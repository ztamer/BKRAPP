import { TouchableOpacity, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Dim, moderateScale } from '@/helpers/dim';
import { CombinedHeaderLayout } from '@/components/template';
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { FilterButton } from '@/components/molecules';
import { DownArrowIcon } from '@/components/atoms/Icons';
import RangeSlider from './RangeSlider';
import { useDispatch } from 'react-redux';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { LookupModule } from '@/store/localStore';

export type Filter = {
  id: string;
  labelAr: string;
  labelEn: string;
};

const SortingCriteriaMock: Filter[] = [
  { id: 'AtoZ', labelAr: 'من أ إلى ي', labelEn: 'From A to Z' },
  { id: 'ZtoA', labelAr: 'من ي إلى أ', labelEn: 'From Z to A' },
  {
    id: 'lowToHight',
    labelAr: 'من الأقل إلى الأعلى سعراً',
    labelEn: 'From lowest to highest price',
  },
  {
    id: 'hightToLow',
    labelAr: 'من الأعلى إلى الأقل سعراً',
    labelEn: 'From highest to lowest price',
  },
];
const citiesInEgypt: Filter[] = [
  {
    id: 'cairo',
    labelAr: 'القاهرة',
    labelEn: 'Cairo',
  },
  {
    id: 'alexandria',
    labelAr: 'الإسكندرية',
    labelEn: 'Alexandria',
  },
  {
    id: 'giza',
    labelAr: 'الجيزة',
    labelEn: 'Giza',
  },
];

const areas: Filter[] = [
  {
    id: 'nasrCity',
    labelAr: 'مدينة نصر',
    labelEn: 'Nasr City',
  },
  {
    id: 'maadi',
    labelAr: 'المعادي',
    labelEn: 'Maadi',
  },
  {
    id: 'heliopolis',
    labelAr: 'مصر الجديدة',
    labelEn: 'Heliopolis',
  },
  {
    id: 'zamalek',
    labelAr: 'الزمالك',
    labelEn: 'Zamalek',
  },
  {
    id: 'downtown',
    labelAr: 'وسط البلد',
    labelEn: 'Downtown',
  },
  {
    id: 'mokattam',
    labelAr: 'المقطم',
    labelEn: 'Mokattam',
  },
  {
    id: 'gardenCity',
    labelAr: 'جاردن سيتي',
    labelEn: 'Garden City',
  },
  {
    id: 'shubra',
    labelAr: 'شبرا',
    labelEn: 'Shubra',
  },
  {
    id: 'newCairo',
    labelAr: 'القاهرة الجديدة',
    labelEn: 'New Cairo',
  },
  {
    id: 'fifthSettlement',
    labelAr: 'التجمع الخامس',
    labelEn: 'Fifth Settlement',
  },
];

const educationalSystem = [
  {
    id: 'american',
    labelAr: 'الأمريكية',
    labelEn: 'American',
  },
  {
    id: 'british',
    labelAr: 'البريطانية',
    labelEn: 'British',
  },
  {
    id: 'french',
    labelAr: 'الفرنسية',
    labelEn: 'French',
  },
  {
    id: 'ib',
    labelAr: 'البكالوريا الدولية',
    labelEn: 'IB - International Baccalaureate',
  },
];

const FilterModal = () => {
  const { gutters, layout, fonts, backgrounds, common } = useTheme();
  const dispatch = useDispatch();
  const [selectedCriteria, setSelectedCriteria] = useState<string>('');
  const [selectedCities, setSelectedCities] = useState<Filter[]>([]);
  const [minValue, setMinValue] = useState(20000);
  const [maxValue, setMaxValue] = useState(110000);

  const [selectedEducationalSystem, setSelectedEducationalSystem] = useState<
    Filter[]
  >([]);
  const [selectedAreas, setSelectedAreas] = useState<Filter[]>([]);
  const [showMoreLength, setShowMoreLength] = useState(3);
  const modalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (modalRef.current) {
      modalRef.current.close();
    }
  };
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.present();
    }
  }, []);

  useEffect(() => {
    dispatch(getCalculatorConfigAction({ name: 'EDUCATION_LOAN' }));
    dispatch(
      LookupModule.actions.getGovernorateAction({
        category: 'governorate_list',
        name: 'governorates',
        depth: 1,
      }),
    );
  }, []);

  return (
    <CombinedHeaderLayout
      containerStyle={layout.flex_1}
      actionText={'Filter'}
      isLoading={false}
      textAlign={'center'}
      handleClose={closeBottomSheet}>
      <BottomSheetScrollView style={[layout.flex_1]}>
        <View style={[gutters.marginVertical_12]}>
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14]}>
            Sort by
          </BaseText>
          {SortingCriteriaMock &&
            SortingCriteriaMock.map(criteria => (
              <FilterButton
                key={criteria.id}
                label={criteria.labelEn}
                isSelected={selectedCriteria === criteria.id}
                onSelect={() => setSelectedCriteria(criteria.id)}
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
            City
          </BaseText>
          {citiesInEgypt &&
            citiesInEgypt.map(city => (
              <FilterButton
                key={city.id}
                label={city.labelEn}
                isSelected={selectedCities.some(
                  selectedCity => selectedCity.id === city.id,
                )}
                type={'checkBox'}
                onSelect={() => {
                  const isCitySelected = selectedCities.some(
                    selectedCity => selectedCity.id === city.id,
                  );
                  if (isCitySelected) {
                    setSelectedCities(
                      selectedCities.filter(
                        selectedCity => selectedCity.id !== city.id,
                      ),
                    );
                  } else {
                    setSelectedCities([...selectedCities, city]);
                  }
                }}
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
        <BaseText
          variant={TextVariant.H3}
          weight={TextWeight.Bold}
          style={[gutters.marginHorizontal_14, gutters.marginVertical_15]}>
          Area
        </BaseText>
        {areas &&
          areas.map((area, index) => {
            if (index + 1 <= showMoreLength)
              return (
                <FilterButton
                  key={area.id}
                  label={area.labelEn}
                  isSelected={selectedAreas.some(
                    selectedCity => selectedCity.id === area.id,
                  )}
                  type={'checkBox'}
                  onSelect={() => {
                    const isAreaSelected = selectedAreas.some(
                      selectedCity => selectedCity.id === area.id,
                    );
                    if (isAreaSelected) {
                      setSelectedAreas(
                        selectedAreas.filter(
                          selectedCity => selectedCity.id !== area.id,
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
        {showMoreLength <= areas.length ? (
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
              View More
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
            Educational system
          </BaseText>
          {educationalSystem &&
            educationalSystem.map(system => (
              <FilterButton
                key={system.id}
                label={system.labelEn}
                isSelected={selectedEducationalSystem.some(
                  selectedCity => selectedCity.id === system.id,
                )}
                type={'checkBox'}
                onSelect={() => {
                  const isEducationSYstemSelected =
                    selectedEducationalSystem.some(
                      educationSYstem => educationSYstem.id === system.id,
                    );
                  if (isEducationSYstemSelected) {
                    setSelectedEducationalSystem(
                      selectedEducationalSystem.filter(
                        educationSYstem => educationSYstem.id !== system.id,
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
            ))}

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
            Tuition fee range
          </BaseText>

          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            style={[gutters.marginHorizontal_14, gutters.marginVertical_10]}>
            {minValue.toLocaleString('en-US')} ~{' '}
            {maxValue.toLocaleString('en-US')} EGP
          </BaseText>

          <View
            style={[gutters.marginVertical_10, gutters.marginHorizontal_20]}>
            <RangeSlider
              sliderWidth={moderateScale(300)}
              min={20000}
              max={110000}
              step={1}
              onValueChange={({ min, max }) => {
                setMinValue(min);
                setMaxValue(max);
              }}
            />
          </View>
        </View>
      </BottomSheetScrollView>
      <BaseButton
        onPress={closeBottomSheet}
        type={'primary'}
        style={[
          layout.center,
          backgrounds.primary,
          gutters.marginVertical_10,
          layout.fullWidth,
        ]}
        label={'Apply Filters (32)'}
        labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
        width={moderateScale(350)}
        height={moderateScale(60)}
      />
    </CombinedHeaderLayout>
  );
};

export default FilterModal;
