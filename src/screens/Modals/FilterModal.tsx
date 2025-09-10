import { TouchableOpacity, View } from 'react-native';
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Dim, moderateScale } from '@/helpers/dim';
import { CombinedHeaderLayout } from '@/components/template';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  useBottomSheet,
} from '@gorhom/bottom-sheet';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { FilterButton } from '@/components/molecules';
import { DownArrowIcon } from '@/components/atoms/Icons';
import RangeSlider from './RangeSlider';
import { MerchantBranchDto } from '@/types/schemas/merchant';
import { SortingCriteria } from '../MerchantList/MerchantList';
import { useTranslation } from 'react-i18next';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useSelector } from 'react-redux';
import { selectMerchantLocations } from '@/store/localStore/merchantStore/selectors';

export type Filter = {
  id: string;
  labelAr: string;
  labelEn: string;
};

const SortingCriteriaMock: Filter[] = [
  {
    id: 'AtoZ',
    labelAr: 'الحروف التصاعدية: من A إلى Z',
    labelEn: 'Ascending letters: A to Z',
  },
  {
    id: 'ZtoA',
    labelAr: 'الحروف التنازلية: من Z إلى A',
    labelEn: 'Descending letters: Z to A',
  },
  {
    id: 'lowToHight',
    labelAr: 'الرسوم الدراسية: من الأدنى إلى الأعلى',
    labelEn: 'Tuition: lowest to highest',
  },
  {
    id: 'hightToLow',
    labelAr: 'الرسوم الدراسية: من الأعلى إلى الأدنى',
    labelEn: 'Tuition: highest to lowest',
  },
];

interface IFilterModal {
  universitiesList?: MerchantBranchDto[];
  handleFilter?: (data: MerchantBranchDto[] | never[]) => void;
  handleCriteria?: Dispatch<SetStateAction<string>>;
  selectedCriteria?: string;
  areasRef?: any;
  citiesRef?: any;
  educationalSystemRef?: any;
}

const FilterModal = ({
  universitiesList,
  handleFilter,
  handleCriteria,
  selectedCriteria,
  areasRef,
  citiesRef,
  educationalSystemRef,
}: IFilterModal) => {
  const { forceClose } = useBottomSheet();
  const { gutters, layout, fonts, backgrounds, common } = useTheme();
  const { t } = useTranslation(['common', 'filter', 'loan']);
  const { isRTL } = useLanguageOrientation();
  const [selectedCriteriaLocalState, setSelectedCriteriaLocalState] =
    useState<string>(() => {
      return selectedCriteria ?? SortingCriteria.AtoZ;
    });
  const [isRangeChanged, setIsRangeChanged] = useState(false);
  const [selectedCities, setSelectedCities] = useState<string[]>(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    citiesRef?.current ?? [],
  );
  const [minValue, setMinValue] = useState(() => {
    const { minTuition } = extractMinMaxTuitionFees();
    return minTuition;
  });
  const [maxValue, setMaxValue] = useState(() => {
    const { maxTuition } = extractMinMaxTuitionFees();
    return maxTuition;
  });
  const merchantLocations = useSelector(selectMerchantLocations);
  const cities = extractDistinctGovernorates(merchantLocations);
  const areas = extractDistinctArea(merchantLocations, selectedCities);
  const educationalSystems = extractDistinctEducationalSystems();
  const { maxTuition, minTuition } = extractMinMaxTuitionFees();
  const [selectedEducationalSystem, setSelectedEducationalSystem] = useState<
    string[]
  >(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    educationalSystemRef?.current ?? [],
  );
  const [selectedAreas, setSelectedAreas] = useState<string[]>(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    areasRef?.current ?? [],
  );
  const [showMoreLength, setShowMoreLength] = useState(3);
  const [showMoreLengthCity, setShowMoreLengthCity] = useState(3);
  const [showMoreLengthEducationalSystem, setShowMoreLengthEducationalSystem] =
    useState(3);
  const modalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (modalRef.current) {
      modalRef.current.close();
    }
    forceClose();
  };

  const result = filterBranches();

  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.present();
    }
  }, []);
  useEffect(() => {
    if (selectedCriteria) setSelectedCriteriaLocalState(selectedCriteria);
  }, [selectedCriteria]);

  const isFilterSelected = () => {
    return (
      selectedAreas.length === 0 &&
      selectedCities.length === 0 &&
      selectedEducationalSystem.length === 0 &&
      !isRangeChanged
    );
  };

  function extractDistinctGovernorates(merchantLocations: any = []) {
    if (!Array.isArray(merchantLocations)) return [];
    return [...new Set(merchantLocations.map(loc => loc.city))];
  }

  function extractDistinctArea(
    merchantLocations: any[] = [],
    selectedCities: string[] = [],
  ) {
    if (!Array.isArray(merchantLocations)) return [];

    if (!selectedCities.length) return [];

    const filtered = merchantLocations.filter(loc =>
      selectedCities.includes(loc.city),
    );
    return [...new Set(filtered.flatMap(loc => loc.areas || []))];
  }

  function extractDistinctEducationalSystems() {
    const educationalSystemsSet = new Set<string>();

    universitiesList?.forEach(item => {
      if (item.merchantBranchAcademicYears) {
        item.merchantBranchAcademicYears.forEach(year => {
          if (year.academicYear && year.academicYear.curriculum) {
            educationalSystemsSet.add(
              isRTL
                ? year.academicYear.curriculum.nameAr
                : year.academicYear.curriculum.nameEn,
            );
          }
        });
      }
    });

    // eslint-disable-next-line @typescript-eslint/no-shadow
    const educationalSystems = [...educationalSystemsSet];

    return educationalSystems;
  }

  function extractMinMaxTuitionFees() {
    let minTuitionFee = Number.POSITIVE_INFINITY;
    let maxTuitionFee = Number.NEGATIVE_INFINITY;

    universitiesList?.forEach(item => {
      if (item.merchantBranchAcademicYears) {
        item.merchantBranchAcademicYears.forEach(year => {
          if (year.minTuition !== undefined && year.maxTuition !== undefined) {
            minTuitionFee = Math.min(minTuitionFee, year.minTuition);
            maxTuitionFee = Math.max(maxTuitionFee, year.maxTuition);
          }
        });
      }
    });

    if (minTuitionFee === Number.POSITIVE_INFINITY) minTuitionFee = 0;
    if (maxTuitionFee === Number.NEGATIVE_INFINITY) maxTuitionFee = 0;

    return {
      minTuition: minTuitionFee ?? 0,
      maxTuition: maxTuitionFee ?? 0,
    };
  }

  function filterBranches(callback?: (data: any) => void) {
    const filteredBranches = universitiesList?.filter(branch => {
      const areaMatch =
        selectedAreas.length === 0 || selectedAreas.includes(branch.area);

      const cityMatch =
        selectedCities.length === 0 ||
        selectedCities.includes(branch.governorate);

      const educationMatch = branch.merchantBranchAcademicYears.some(
        year =>
          selectedEducationalSystem.length === 0 ||
          selectedEducationalSystem.includes(
            year.academicYear.curriculum.nameEn,
          ),
      );

      const tuitionMatch = branch.merchantBranchAcademicYears.some(
        year =>
          (minValue === null || year.minTuition >= minValue) &&
          (maxValue === null || year.maxTuition <= maxValue),
      );

      return areaMatch && cityMatch && educationMatch && tuitionMatch;
    });

    callback?.(filteredBranches);
    return filteredBranches?.length ?? 0;
  }

  useEffect(() => {
    // eslint-disable-next-line no-param-reassign, react-compiler/react-compiler
    areasRef.current = selectedAreas;
    // eslint-disable-next-line no-param-reassign
    citiesRef.current = selectedCities;
    // eslint-disable-next-line no-param-reassign
    educationalSystemRef.current = selectedEducationalSystem;
  }, [selectedAreas, selectedCities, selectedEducationalSystem]);

  return (
    <CombinedHeaderLayout
      containerStyle={layout.flex_1}
      actionText={t('filter:FILTER')}
      isLoading={false}
      textAlign={'center'}
      handleClose={closeBottomSheet}>
      <BottomSheetScrollView style={[layout.flex_1]}>
        <View style={[gutters.marginVertical_12]}>
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14, gutters.marginVertical_12]}>
            {t('filter:SORT_BY')}
          </BaseText>
          {SortingCriteriaMock &&
            SortingCriteriaMock.map(criteria => (
              <FilterButton
                key={criteria.id}
                label={isRTL ? criteria.labelAr : criteria.labelEn}
                isSelected={selectedCriteriaLocalState === criteria.id}
                onSelect={() => setSelectedCriteriaLocalState(criteria.id)}
              />
            ))}
          <View
            style={[
              common.dividerLarge,
              gutters.marginTop_20,
              { width: Dim.getHorizontalDimension(400) },
            ]}
          />
        </View>
        <View>
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14, gutters.marginVertical_15]}>
            {t('loan:LocatorScreen.City')}
          </BaseText>
          {cities &&
            cities.map((city, index) => {
              if (index <= showMoreLengthCity) {
                return (
                  <FilterButton
                    key={city}
                    label={city}
                    isSelected={selectedCities.some(
                      selectedCity => selectedCity === city,
                    )}
                    type={'checkBox'}
                    onSelect={() => {
                      const isCitySelected = selectedCities.some(
                        selectedCity => selectedCity === city,
                      );
                      if (isCitySelected) {
                        setSelectedCities(
                          selectedCities.filter(
                            selectedCity => selectedCity !== city,
                          ),
                        );
                      } else {
                        setSelectedCities([...selectedCities, city]);
                      }
                    }}
                  />
                );
              }
              return null;
            })}

          {showMoreLengthCity < cities.length - 1 ? (
            <TouchableOpacity
              style={[
                gutters.marginHorizontal_14,
                layout.row,
                { gap: 10, alignItems: 'center' },
              ]}
              onPress={() =>
                setShowMoreLengthCity(previousState => previousState + 3)
              }>
              <BaseText
                variant={TextVariant.M}
                weight={TextWeight.Bold}
                color={'primary'}
                style={[{ fontSize: moderateScale(16) }]}>
                {t('filter:VIEW_MORE')}
              </BaseText>
              <DownArrowIcon fill={'#006A73'} height={moderateScale(20)} />
            </TouchableOpacity>
          ) : null}
          <View
            style={[
              common.dividerLarge,
              gutters.marginTop_20,
              { width: Dim.getHorizontalDimension(400) },
            ]}
          />
        </View>
        <BaseText
          variant={TextVariant.H3}
          weight={TextWeight.Bold}
          style={[gutters.marginHorizontal_14, gutters.marginVertical_15]}>
          {t('loan:LocatorScreen.Area')}
        </BaseText>
        {areas &&
          areas.map((area, index) => {
            if (index <= showMoreLength)
              return (
                <FilterButton
                  key={area}
                  label={area}
                  isSelected={selectedAreas.some(
                    selectedCity => selectedCity === area,
                  )}
                  type={'checkBox'}
                  onSelect={() => {
                    const isAreaSelected = selectedAreas.some(
                      selectedCity => selectedCity === area,
                    );
                    if (isAreaSelected) {
                      setSelectedAreas(
                        selectedAreas.filter(
                          selectedCity => selectedCity !== area,
                        ),
                      );
                    } else {
                      setSelectedAreas([...selectedAreas, area]);
                    }
                  }}
                />
              );
            return null;
          })}
        {showMoreLength < areas.length - 1 ? (
          <TouchableOpacity
            style={[
              gutters.marginHorizontal_14,
              layout.row,
              { gap: 10, alignItems: 'center' },
            ]}
            onPress={() =>
              setShowMoreLength(previousState => previousState + 3)
            }>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              color={'primary'}
              style={[{ fontSize: moderateScale(16) }]}>
              {t('filter:VIEW_MORE')}
            </BaseText>
            <DownArrowIcon fill={'#006A73'} height={moderateScale(20)} />
          </TouchableOpacity>
        ) : null}
        <View
          style={[
            common.dividerLarge,
            gutters.marginTop_20,
            { width: Dim.getHorizontalDimension(400) },
          ]}
        />
        <View>
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14, gutters.marginVertical_15]}>
            {t('filter:EDUCATIONAL_SYSTEM')}
          </BaseText>
          {educationalSystems &&
            educationalSystems.map((system, index) => {
              if (index <= showMoreLengthEducationalSystem) {
                return (
                  <FilterButton
                    key={system}
                    label={system}
                    isSelected={selectedEducationalSystem.some(
                      selectedSystem => selectedSystem === system,
                    )}
                    type={'checkBox'}
                    onSelect={() => {
                      const isEducationSYstemSelected =
                        selectedEducationalSystem.some(
                          educationSYstem => educationSYstem === system,
                        );
                      if (isEducationSYstemSelected) {
                        setSelectedEducationalSystem(
                          selectedEducationalSystem.filter(
                            educationSYstem => educationSYstem !== system,
                          ),
                        );
                      } else {
                        setSelectedEducationalSystem([
                          ...selectedEducationalSystem,
                          system,
                        ]);
                      }
                    }}
                  />
                );
              }
              return null;
            })}
          {showMoreLengthEducationalSystem <= areas.length ? (
            <TouchableOpacity
              style={[
                gutters.marginHorizontal_14,
                layout.row,
                { gap: 10, alignItems: 'center' },
              ]}
              onPress={() =>
                setShowMoreLengthEducationalSystem(
                  previousState => previousState + 3,
                )
              }>
              <BaseText
                variant={TextVariant.M}
                weight={TextWeight.Bold}
                color={'primary'}
                style={[{ fontSize: moderateScale(16) }]}>
                {t('filter:VIEW_MORE')}
              </BaseText>
              <DownArrowIcon fill={'#006A73'} height={moderateScale(20)} />
            </TouchableOpacity>
          ) : null}
          <View
            style={[
              common.dividerLarge,
              gutters.marginTop_20,
              { width: Dim.getHorizontalDimension(400) },
            ]}
          />
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14, gutters.marginVertical_15]}>
            {t('common:TUITION_FEE_RANGE')}
          </BaseText>

          {minValue !== null && maxValue !== null && (
            <BaseText
              variant={TextVariant.H3}
              weight={TextWeight.Bold}
              style={[gutters.marginHorizontal_14, gutters.marginVertical_10]}>
              {`${minValue.toLocaleString('en-US')} ~ ${maxValue.toLocaleString(
                'en-US',
              )} EGP`}
            </BaseText>
          )}
        </View>
        <View
          style={[
            gutters.marginVertical_5,
            {
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            },
          ]}>
          <RangeSlider
            sliderWidth={moderateScale(318)}
            min={minTuition}
            max={maxTuition}
            step={1}
            onValueChange={({ min, max }) => {
              setMinValue(min);
              setMaxValue(max);
              setIsRangeChanged(true);
            }}
          />
        </View>
      </BottomSheetScrollView>
      <BaseButton
        onPress={() => {
          closeBottomSheet();
          handleCriteria?.(selectedCriteriaLocalState);
          filterBranches(data => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            !isFilterSelected() && handleFilter?.(data);
          });
          forceClose();
        }}
        type={'primary'}
        style={[
          layout.center,
          backgrounds.primary,
          gutters.marginVertical_10,
          layout.fullWidth,
        ]}
        label={`${t('filter:APPLY_FILTER', {
          result,
        })}`}
        labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
        width={moderateScale(350)}
        height={moderateScale(60)}
      />
    </CombinedHeaderLayout>
  );
};

export default FilterModal;
