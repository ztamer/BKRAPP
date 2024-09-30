/* eslint-disable no-param-reassign */
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import HorizontalIllustration from '@/components/molecules/Cards/DescribedIllustration/HorizontalIllustration';
import QuestionCard from '@/components/organism/QuestionCard';
import { EmptyViewComponent } from '@/components/template/SafeScreen/SafeScreen';
import { Languages } from '@/enums/Languages';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import {
  getMerchantCurriculumAction,
  getUniversitiesAction,
  setSelectedMerchantTypeAction,
} from '@/store/localStore/merchantStore/action';
import {
  getMerchantLoaderSelector,
  selectMerchantCurriculumList,
  selectMerchantList,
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
import { SortingCriteria } from './MerchantList';
import { Spacer } from '@/components/molecules';

const MerchantListSortedByFees = ({
  navigation,
  route,
  universitiesList,
  sortCriteria,
  selectedSystemProp,
  handleSystemChange,
  handleUniversitiesListChange,
}: ApplicationScreenProps<Pages.MERCHANT_LIST> & {
  universitiesList: MerchantBranchDto[];
  sortCriteria: string;
  selectedSystemProp: number;
  handleSystemChange: (circuilm: string, system: number) => void;
  handleUniversitiesListChange: (universities: MerchantBranchDto[]) => void;
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common', 'home']);

  const { layout, gutters, borders, backgrounds } = useTheme();

  const scrollRef = useRef<FlashList<any>>(null);
  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;

  const universitiesListData: MerchantBranchDto[] =
    useSelector(selectMerchantList);

  const [title, setTitle] = useState<string>('');

  const [curuclim, setCurculm] = useState<string | undefined>(undefined);

  const [selectedSystem, setSelectedSystem] = useState<number>(0);
  const [educationalSystem, setEducationalSystem] = useState<
    EducationalSystem[] | null
  >(null);

  const [universitiesListState, setUniversitiesListListState] = useState<
    MerchantBranchDto[] | never[]
  >([]);
  const [universitiesListSorted, setUniversitiesListSorted] = useState<
    MerchantBranchDto[] | never[]
  >([]);
  const previousSelectedMerchantType = useSelector(selectMerchantSelectedType);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const curriculumList = useSelector(selectMerchantCurriculumList);
  const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);

  useEffect(() => {
    if (selectedSystemProp) {
      setSelectedSystem(selectedSystemProp);
    }
  }, [selectedSystemProp]);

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
    if (curuclim && universitiesListData?.length) {
      setUniversitiesListListState([]);
      setUniversitiesListSorted([]);

      if (curuclim.toUpperCase() === 'ALL') {
        setUniversitiesListListState(universitiesListData);
        setUniversitiesListSorted(universitiesListData);
      } else {
        const data = filterByCurriculum(universitiesListData, curuclim);
        setUniversitiesListListState(data);
        setUniversitiesListSorted(data);
      }
    }
  }, [curuclim, universitiesListData]);

  useEffect(() => {
    if (!curriculumList) {
      dispatch(getMerchantCurriculumAction());
    } else {
      setEducationalSystem([
        {
          id: 0,
          nameEn: 'All',
          nameAr: 'All',
          descriptionAr: '_',
          descriptionEn: '_',
        },
        ...curriculumList,
      ]);
    }
  }, [curriculumList]);

  useEffect(() => {
    if (universitiesList?.length) {
      setUniversitiesListListState(previousState => [
        ...previousState,
        ...universitiesList,
      ]);
    } else {
      setUniversitiesListListState([]);
    }
  }, [universitiesList?.length]);

  useEffect(() => {
    if (universitiesList.length && sortCriteria) {
      const sortedData = universitiesList.map(item => ({
        ...item,
        merchantBranchAcademicYears: item.merchantBranchAcademicYears
          .slice()
          .sort((a, b) =>
            sortCriteria === SortingCriteria.LowToHigh
              ? a.minTuition - b.minTuition
              : a.maxTuition - b.maxTuition,
          ),
      }));

      sortedData.sort((a, b) => {
        // eslint-disable-next-line no-nested-ternary
        const tuitionA = a.merchantBranchAcademicYears[0]
          ? sortCriteria === SortingCriteria.LowToHigh
            ? a.merchantBranchAcademicYears[0].minTuition
            : a.merchantBranchAcademicYears[0].maxTuition
          : 0;
        // eslint-disable-next-line no-nested-ternary
        const tuitionB = b.merchantBranchAcademicYears[0]
          ? sortCriteria === SortingCriteria.LowToHigh
            ? b.merchantBranchAcademicYears[0].minTuition
            : b.merchantBranchAcademicYears[0].maxTuition
          : 0;

        return tuitionA - tuitionB;
      });

      setUniversitiesListSorted(sortedData);
    }
  }, [universitiesList, sortCriteria]);

  useEffect(() => {
    handleUniversitiesListChange(universitiesListState);
  }, [universitiesListState]);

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

  return (
    <View style={[layout.flex_1]}>
      <FlashList
        ref={scrollRef}
        contentContainerStyle={{
          paddingHorizontal: 22,
          paddingVertical: 2,
        }}
        data={universitiesListSorted}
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
        collapsable
        /*eslint-disable-next-line @typescript-eslint/no-unused-vars*/
        getItemType={_ => {
          // To achieve better performance, specify the type based on the item
          return 'row';
        }}
        estimatedItemSize={150}
        renderItem={({
          item,
          ...rest
        }: ListRenderItemInfo<MerchantBranchDto>) => {
          return renderListItem({ item, ...rest });
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => {
          return (
            <View style={[gutters.marginVertical_15]}>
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
                        handleSystemChange?.(item?.nameEn, item?.id);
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
              <View
                style={[
                  gutters.marginHorizontal_10,
                  gutters.marginVertical_10,
                ]}>
                <BaseText
                  variant={TextVariant.S}
                  color={'bodyGray2'}
                  textAlign={'left'}>
                  Showing {universitiesListSorted?.length ?? 0}{' '}
                  {title ? t(title, title) : ''}
                </BaseText>
              </View>
            </View>
          );
        }}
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
                    onButtonPress={() => Linking.openURL(`tel:${999999}`)}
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
    </View>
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

export default MerchantListSortedByFees;
