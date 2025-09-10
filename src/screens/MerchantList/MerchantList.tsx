/* eslint-disable no-param-reassign */
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { AlphabetButton, Spacer } from '@/components/molecules';
import HorizontalIllustration from '@/components/molecules/Cards/DescribedIllustration/HorizontalIllustration';
import QuestionCard from '@/components/organism/QuestionCard';
import { BottomSheetContainer } from '@/components/template';
import SafeScreen, {
  EmptyViewComponent,
} from '@/components/template/SafeScreen/SafeScreen';
import { Languages } from '@/enums/Languages';
import { Modals, Pages } from '@/enums/Pages';
import { ALPHABETS } from '@/helpers/constants';
import { moderateScale } from '@/helpers/dim';
import {
  getMerchantCurrentPageAction,
  getMerchantCurriculumAction,
  getMerchantLocationsAction,
  getUniversitiesAction,
  resetUniversitiesAction,
  setSelectedMerchantTypeAction,
} from '@/store/localStore/merchantStore/action';
import {
  getMerchantLoaderSelector,
  selectMerchantCurriculumList,
  selectMerchantList,
  selectMerchantLocations,
  selectMerchantPage,
  selectMerchantSelectedType,
} from '@/store/localStore/merchantStore/selectors';
import { AccountStatus } from '@/store/localStore/merchantStore/types';
import { useTheme } from '@/theme';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  EducationalSystem,
  IMerchantType,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import {
  FlashList,
  ListRenderItem,
  ListRenderItemInfo,
} from '@shopify/flash-list';
import i18next from 'i18next/index';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import FilterModal from '../Modals/FilterModal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import MerchantListSortedByFees from './MerchantListSortedByFees';

export enum SortingCriteria {
  AtoZ = 'AtoZ',
  ZtoA = 'ZtoA',
  LowToHigh = 'lowToHight',
  HighToLow = 'hightToLow',
}

const MerchantsLoader = () => {
  const { layout, gutters, borders } = useTheme();

  return (
    <View style={[gutters.rowGap_10]}>
      <View
        style={[
          layout.rowHCenter,
          layout.justifyBetween,
          gutters.columnGap_10,
        ]}>
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonCard
            key={index}
            width={moderateScale(100)}
            height={moderateScale(50)}
            style={[borders.rounded_20]}
          />
        ))}
      </View>
      <View style={[layout.rowHCenter, layout.justifyBetween]}>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard
            key={index}
            width={moderateScale(50)}
            height={moderateScale(50)}
            style={[borders.rounded_50]}
          />
        ))}
      </View>
      <View
        style={[
          layout.rowHCenter,
          gutters.columnGap_10,
          gutters.rowGap_10,
          layout.flex_1,
          layout.wrap,
        ]}>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard
            key={index}
            style={[{ flexBasis: '48%' }]} // 48% to leave room for spacing between cards
            height={moderateScale(100)}
          />
        ))}
      </View>
    </View>
  );
};

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common', 'home']);
  const { common, colors, layout, gutters, borders, backgrounds } = useTheme();

  const areasRef = useRef();
  const citiesRef = useRef();
  const educationalSystemRef = useRef();
  const filterModalRef = useRef<BottomSheetModal>(null);
  const scrollRef = useRef<FlashList<any>>(null);

  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;

  const [selectedCriteria, setSelectedCriteria] = useState<string>(
    SortingCriteria.AtoZ,
  );
  const [title, setTitle] = useState<string>('');
  const [curuclim, setCurculm] = useState<string | undefined>(undefined);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedSystem, setSelectedSystem] = useState<number>(0);
  const [educationalSystem, setEducationalSystem] = useState<
    EducationalSystem[] | null
  >(null);
  const [universitiesListState, setUniversitiesListListState] = useState<
    MerchantBranchDto[] | never[]
  >([]);
  const [merchantFilterState, setMerchantFilterState] = useState<
    MerchantBranchDto[] | never[]
  >([]);
  const [isListRendered, setIsListRendered] = useState(false);

  const universitiesList: MerchantBranchDto[] = useSelector(selectMerchantList);
  const previousSelectedMerchantType = useSelector(selectMerchantSelectedType);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const curriculumList = useSelector(selectMerchantCurriculumList);
  const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);

  useEffect(() => {
    if (merchantCategory) {
      setTitle(
        i18next.language === Languages.AR
          ? merchantCategory.nameAr
          : merchantCategory.nameEn,
      );
      if (
        previousSelectedMerchantType &&
        merchantCategory &&
        previousSelectedMerchantType.id !== merchantCategory.id
      ) {
        dispatch(setSelectedMerchantTypeAction(merchantCategory));
        handleQuery(0);
      }
    }
  }, [merchantCategory, previousSelectedMerchantType?.id]);

  const handleQuery = (page?: number) => {
    dispatch(
      getUniversitiesAction({
        //@ts-ignore
        body: {
          merchantType: merchantCategory?.key,
          statusList: [AccountStatus.PUBLISHED],
          ...(curuclim?.toUpperCase() === 'ALL'
            ? null
            : { curriculum: curuclim }),
        },
        queryParams: {
          page: page ?? currentMerchantPage,
          size: 1000,
        },
      }),
    );
  };

  function filterByCurriculum(
    branches: MerchantBranchDto[],
    curriculumName: string,
  ) {
    return branches.filter(branch =>
      branch.merchantBranchAcademicYears.some(
        year => year.academicYear.curriculum.nameEn === curriculumName,
      ),
    );
  }
  useEffect(() => {
    if (curuclim && universitiesList?.length) {
      setIsListRendered(false); // Reset rendering state when data changes
      if (curuclim.toUpperCase() === 'ALL') {
        setUniversitiesListListState(universitiesList);
        setMerchantFilterState(universitiesList);
      } else {
        const data = filterByCurriculum(universitiesList, curuclim);
        setUniversitiesListListState(data);
        setMerchantFilterState(data);
      }
    }
  }, [curuclim, universitiesList]);

  useEffect(() => {
    handleQuery(0);
    dispatch(
      getMerchantCurriculumAction({
        academicLevelId: merchantCategory?.id,
      }),
    );
    return () => {
      dispatch(getMerchantCurrentPageAction(1));
      dispatch(resetUniversitiesAction());
    };
  }, []);

  useEffect(() => {
    if (curriculumList) {
      setEducationalSystem([
        {
          id: 0,
          nameEn: 'All',
          nameAr: 'الاخنيارات',
          descriptionAr: '_',
          descriptionEn: '_',
        },
        ...curriculumList,
      ]);
    }
  }, [curriculumList]);

  useEffect(() => {
    if (universitiesList?.length) {
      setIsListRendered(false); // Reset rendering state when new data comes in
      setUniversitiesListListState(previousState => [
        ...previousState,
        ...universitiesList,
      ]);
      setMerchantFilterState(previousState => [
        ...previousState,
        ...universitiesList,
      ]);
    } else {
      setUniversitiesListListState([]);
      setMerchantFilterState([]);
    }
  }, [universitiesList?.length]);

  useEffect(() => {
    if (merchantCategory?.key) {
      dispatch(
        getMerchantLocationsAction({ academicLevel: merchantCategory.key }),
      );
    }
  }, [merchantCategory?.key, dispatch]);

  // Set list as rendered when data is available and ready
  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (universitiesListState.length > 0 && !isListRendered) {
      // Use a small delay to ensure FlashList has processed the data
      const timer = setTimeout(() => {
        setIsListRendered(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [universitiesListState.length, isListRendered]);

  const handleApplyLoanBtn = (item: MerchantBranchDto) => {
    navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };

  const renderListItem: ListRenderItem<MerchantBranchDto> = ({ item }) => {
    return (
      <HorizontalIllustration
        key={item?.merchant?.id}
        navigateToDetails={() => {
          handleApplyLoanBtn(item);
        }}
        item={item}
      />
    );
  };

  const scrollToIndex = (index: number) => {
    scrollRef?.current?.scrollToIndex({
      animated: true,
      index,
    });
  };
  const ALPHABET_STATE =
    selectedCriteria === SortingCriteria.ZtoA
      ? [...ALPHABETS].reverse()
      : ALPHABETS;

  const groupMerchantsByAlphabet = (() => {
    const groupedMerchants: (string | MerchantBranchDto)[] = [];
    const merchants = universitiesListState;
    if (!merchants?.length) return [];
    ALPHABET_STATE.forEach(letter => {
      groupedMerchants.push(letter.toUpperCase());

      const merchantsForLetter = merchants.filter(merchant => {
        return (
          merchant?.displayNameEn &&
          merchant?.displayNameEn.charAt(0).toLowerCase() ===
            letter.toLowerCase()
        );
      });

      groupedMerchants.push(...merchantsForLetter);
    });

    return groupedMerchants;
  })();

  const stickyHeaderIndices = groupMerchantsByAlphabet
    .map((item, index) => {
      if (typeof item === 'string') {
        return index;
      }
      return null;
    })
    .filter(item => item !== null) as number[];

  return (
    <SafeScreen
      title={t(title, title) ?? t('MerchantList')}
      displayBackIcon
      filterIconPointerEvents={merchantDetailsLoading ? 'none' : 'auto'}
      displayFilterIcon
      onPressFilterIcon={() => filterModalRef?.current?.present()}
      customBackAction={() => {
        navigation.canGoBack()
          ? navigation.goBack()
          : navigation.navigate(Pages.HOME_SCREEN);
      }}>
      <View style={[layout.flex_1, gutters.paddingVertical_20]}>
        {/* eslint-disable-next-line no-nested-ternary */}
        {merchantDetailsLoading || !isListRendered ? (
          <View style={gutters.paddingHorizontal_20}>
            <MerchantsLoader />
          </View>
        ) : selectedCriteria === SortingCriteria.HighToLow ||
          selectedCriteria === SortingCriteria.LowToHigh ? (
          <MerchantListSortedByFees
            navigation={navigation}
            selectedSystemProp={selectedSystem}
            handleUniversitiesListChange={universities => {
              setMerchantFilterState(universities);
            }}
            handleSystemChange={(circuilm, system) => {
              setCurculm(circuilm);
              setSelectedSystem(system);
            }}
            route={route}
            universitiesList={universitiesListState}
            sortCriteria={selectedCriteria}
          />
        ) : (
          <>
            {/* The header is no longer set as the ListHeaderComponent bc of the padding , if there is any other solution for that please return everything as it was */}
            <View
              style={[
                gutters.rowGap_10,
                gutters.marginBottom_16,
                gutters.paddingLeft_20,
              ]}>
              {educationalSystem && (
                <FlatList
                  horizontal
                  data={educationalSystem}
                  style={[{ maxHeight: moderateScale(40) }]}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedSystem(item.id);
                        setCurculm(item?.nameEn);
                      }}
                      style={[
                        layout.center,
                        gutters.paddingVertical_5,
                        gutters.paddingHorizontal_20,
                        gutters.marginRight_5,
                        borders.rounded_50,
                        selectedSystem === item.id
                          ? backgrounds.primary
                          : backgrounds.primaryLight500,
                      ]}>
                      <BaseText
                        variant={TextVariant.M}
                        weight={TextWeight.Bold}
                        color={
                          selectedSystem === item.id
                            ? 'primaryLight'
                            : 'primary'
                        }>
                        {item.nameEn}
                      </BaseText>
                    </TouchableOpacity>
                  )}
                  keyExtractor={item => `edu-system-${item.id}`}
                />
              )}
              <View>
                <FlatList
                  style={[
                    layout.row,
                    borders.rounded_16,
                    gutters.padding_5,
                    gutters.marginVertical_10,
                    gutters.columnGap_5,
                  ]}
                  showsHorizontalScrollIndicator={false}
                  fadingEdgeLength={300}
                  scrollEventThrottle={400}
                  horizontal
                  data={ALPHABET_STATE}
                  renderItem={({ item }) => (
                    <AlphabetButton
                      letter={item}
                      scrollTo={letter => {
                        const indexOfSection = groupMerchantsByAlphabet?.slice(
                          0,
                          groupMerchantsByAlphabet?.indexOf(
                            letter?.toUpperCase(),
                          ),
                        )?.length;
                        scrollToIndex(indexOfSection);
                        setSelectedLetter(letter);
                      }}
                      selectedChar={selectedLetter ?? 'a'}
                    />
                  )}
                  keyExtractor={item => item}
                />
              </View>
              <View style={[gutters.marginHorizontal_10]}>
                <BaseText
                  variant={TextVariant.S}
                  color={'bodyGray2'}
                  textAlign={'left'}>
                  Showing {universitiesListState?.length ?? 0}{' '}
                  {title ? t(title, title) : ''}
                </BaseText>
              </View>
            </View>
            <FlashList
              ref={scrollRef}
              data={groupMerchantsByAlphabet}
              keyExtractor={(item, index) =>
                typeof item === 'string'
                  ? index?.toString()
                  : `${item?.id?.toString()}-${index?.toString()}`
              }
              nestedScrollEnabled
              ItemSeparatorComponent={() => (
                <View style={{ height: moderateScale(12) }} />
              )}
              numColumns={2}
              contentContainerStyle={{
                paddingHorizontal: 22,
                paddingVertical: 2,
              }}
              collapsable
              overrideItemLayout={(_layout, item, index, maxColumns) => {
                if (typeof item === 'string') {
                  _layout.span = 2;
                } else {
                  _layout.span = 1;
                }
                // _layout.size = 2;
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                maxColumns = 2;
              }}
              stickyHeaderIndices={stickyHeaderIndices}
              getItemType={item => {
                // To achieve better performance, specify the type based on the item
                return typeof item === 'string' ? 'sectionHeader' : 'row';
              }}
              estimatedItemSize={100}
              renderItem={({
                item,
                ...rest
              }: ListRenderItemInfo<MerchantBranchDto | string>) => {
                if (typeof item === 'string') {
                  return (
                    <View
                      style={[
                        layout.rowHCenter,
                        layout.fullWidth,
                        gutters.columnGap_10,
                        backgrounds.base,
                      ]}>
                      <View
                        style={[
                          common.divider,
                          {
                            width: 'auto',
                            flex: 0.8,
                            borderBottomColor: colors.gray100,
                          },
                        ]}
                      />
                      <BaseText variant={TextVariant.H2}>{item}</BaseText>
                      <View
                        style={[
                          common.divider,
                          {
                            width: 'auto',
                            flex: 0.8,
                            borderBottomColor: colors.gray100,
                          },
                        ]}
                      />
                    </View>
                  );
                }
                return renderListItem({ item, ...rest });
              }}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={() => {
                if (!merchantDetailsLoading) {
                  return (
                    <View style={[gutters.rowGap_20, gutters.marginTop_20]}>
                      <View style={[styles.container]}>
                        <BaseText color={'bodyGray2'} variant={TextVariant.S}>
                          {t('common:list_end')}
                        </BaseText>
                      </View>
                      <View style={[styles.container]}>
                        <View style={styles.line} />
                      </View>
                      <View>
                        <QuestionCard
                          title={t('home:entity_not_found_title')}
                          description={t('home:entity_not_found_description')}
                          buttonText={t('home:entity_not_found_button_text')}
                          // eslint-disable-next-line @typescript-eslint/no-misused-promises
                          onButtonPress={() => Linking.openURL(`tel:${17317}`)}
                        />
                        <Spacer height={moderateScale(100)} />
                      </View>
                    </View>
                  );
                }
                return null;
              }}
              ListEmptyComponent={EmptyViewComponent}
            />
          </>
        )}
      </View>
      <BottomSheetContainer
        name={Modals.FILTER_MODAL}
        ref={filterModalRef}
        enableDismissOnClose
        onDismiss={() =>
          filterModalRef &&
          filterModalRef.current &&
          filterModalRef.current.close()
        }
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        snapPoints={['100%', '100%']}>
        <FilterModal
          universitiesList={merchantFilterState}
          handleFilter={data => {
            setUniversitiesListListState(data);
            filterModalRef.current?.close();
          }}
          areasRef={areasRef}
          citiesRef={citiesRef}
          educationalSystemRef={educationalSystemRef}
          selectedCriteria={selectedCriteria}
          handleCriteria={setSelectedCriteria}
        />
      </BottomSheetContainer>
    </SafeScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    width: '100%',
    height: 3,
    backgroundColor: '#DEEBED',
  },
});

export default MerchantList;
