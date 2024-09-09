import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  TouchableOpacity,
  View,
  StyleSheet,
  Linking,
} from 'react-native';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  getMerchantLoaderSelector,
  selectMerchantCurriculumList,
  selectMerchantIsLastPage,
  selectMerchantList,
  selectMerchantPage,
  selectMerchantSelectedType,
} from '@/store/localStore/merchantStore/selectors';
import {
  getMerchantCurrentPageAction,
  getMerchantCurriculumAction,
  getUniversitiesAction,
  resetUniversitiesAction,
  setSelectedMerchantTypeAction,
} from '@/store/localStore/merchantStore/action';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import {
  EducationalSystem,
  IMerchantType,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import SafeScreen, {
  EmptyViewComponent,
} from '@/components/template/SafeScreen/SafeScreen';
import { AccountStatus } from '@/store/localStore/merchantStore/types';
import { moderateScale } from '@/helpers/dim';
import HorizontalIllustration from '@/components/molecules/Cards/DescribedIllustration/HorizontalIllustration';
import QuestionCard from '@/components/organism/QuestionCard';
// import { BaseTextFlatList } from '@/components/atoms/BaseText/BaseTextFlatList';
// import { moderateScale } from '@/helpers/dim';

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common', 'home']);
  const { layout, gutters, borders, backgrounds } = useTheme();

  const scrollRef = useRef<FlatList<any>>(null);

  const [refreshing, setRefreshing] = useState(false);
  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;
  const [title, setTitle] = useState<string>('');
  // const [groupedUniversities, setGroupedUniversities] = useState<
  //   | {
  //       [key: string]: MerchantBranchDto[] | null;
  //     }
  //   | null
  //   | never[]
  // >({});

  const [curuclim, setCurculm] = useState<string | undefined>(undefined);

  // const startingLetters = useMemo(() => {
  //   return Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
  // }, []);
  const [selectedLetter] = useState<string | null>(null);

  const [selectedSystem, setSelectedSystem] = useState<number>(0);
  const [educationalSystem, setEducationalSystem] = useState<
    EducationalSystem[] | null
  >(null);

  const [universitiesListState, setUniversitiesListListState] = useState<
    MerchantBranchDto[] | never[]
  >([]);

  const universitiesList: MerchantBranchDto[] = useSelector(selectMerchantList);
  const previousSelectedMerchantType = useSelector(selectMerchantSelectedType);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const curriculumList = useSelector(selectMerchantCurriculumList);
  const isLastPage = useSelector(selectMerchantIsLastPage);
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
        body: {
          merchantType: merchantCategory?.key,
          statusList: [AccountStatus.PUBLISHED],
          ...(curuclim === 'ALL' ? null : { curriculum: curuclim }),
          ...(selectedLetter === '#'
            ? null
            : { firstCharacter: selectedLetter }),
        },
        queryParams: {
          page: page ?? currentMerchantPage,
          size: 10,
        },
      }),
    );
  };

  useEffect(() => {
    if (curuclim) {
      setUniversitiesListListState([]);
      dispatch(
        getUniversitiesAction({
          body: {
            merchantType: merchantCategory?.key,
            statusList: [AccountStatus.PUBLISHED, AccountStatus.UNPUBLISHED],
            ...(curuclim === 'ALL' ? null : { curriculum: curuclim }),
            ...(selectedLetter === '#'
              ? null
              : { firstCharacter: selectedLetter }),
          },
          queryParams: {
            page: currentMerchantPage,
            size: 10,
          },
        }),
      );
    }
  }, [curuclim, currentMerchantPage, selectedLetter]);

  useEffect(() => {
    handleQuery(0);
    return () => {
      dispatch(getMerchantCurrentPageAction(1));
      dispatch(resetUniversitiesAction());
    };
  }, []);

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
  }, [universitiesList]);

  // const updateGroupedUniversities = () => {
  //   // const updatedGroupedUniversities: { [key: string]: MerchantBranchDto[] } =
  //   //   {};
  //   // universitiesList?.forEach(university => {
  //   //   let firstLetter = '';
  //   //   if (i18next.language === Languages.AR && university.branchNameAr) {
  //   //     firstLetter = university.branchNameAr?.trim()?.charAt(0);
  //   //   } else if (i18next.language === Languages.EN && university.branchNameEn) {
  //   //     firstLetter = university.branchNameEn?.trim()?.charAt(0).toUpperCase();
  //   //   } else {
  //   //     firstLetter = '#';
  //   //   }
  //   //   if (!updatedGroupedUniversities[firstLetter]) {
  //   //     updatedGroupedUniversities[firstLetter] = [];
  //   //   }
  //   //   updatedGroupedUniversities[firstLetter].push(university);
  //   // });
  //   // setGroupedUniversities(universitiesList);
  // };

  // useEffect(() => {
  //   if (universitiesList && universitiesList.length) {
  //     updateGroupedUniversities();
  //   } else {
  //     setGroupedUniversities([]);
  //   }
  // }, [universitiesList]);

  // useEffect(() => {
  //   if (startingLetters && startingLetters?.length > 0) {
  //     setSelectedLetter('#');
  //   }
  // }, [startingLetters]);

  const handleEndReached = () => {
    if (universitiesList && !isLastPage) {
      dispatch(getMerchantCurrentPageAction(currentMerchantPage + 1));
      handleQuery(currentMerchantPage + 1);
    }
  };

  const handleApplyLoanBtn = (item: MerchantBranchDto) => {
    navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };

  const renderItem: ListRenderItem<MerchantBranchDto> = ({ item }) => {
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

  const handleRefresh = () => {
    setRefreshing(true);
    dispatch(resetUniversitiesAction());
    handleQuery(0);
    setRefreshing(false);
  };

  // const scrollToLetter = (letter: string) => {
  //   setSelectedLetter(letter);
  // };

  // const scrollToIndex = (index: number) => {
  //   scrollRef?.current?.scrollToIndex({
  //     index,
  //   });
  // };

  // const renderHorizontalFlatList = ({ item: letter }: { item: string }) => {
  //   return (
  //     // <View key={letter} style={[layout.fullWidth, layout.relative]}>
  //     //   <BaseTextFlatList
  //     //     variant={TextVariant.H3}
  //     //     textAlign={'center'}
  //     //     line={'through'}>
  //     //     {letter}
  //     //   </BaseTextFlatList>
  //     //   {!groupedUniversities?.[letter] ? (
  //     //     <Spacer height={moderateScale(20)} />
  //     //   ) : (
  //     <FlatList
  //       style={[layout.fullWidth, layout.relative]}
  //       data={groupedUniversities?.[letter]}
  //       horizontal={false}
  //       numColumns={2}
  //       renderItem={renderItem}
  //       keyExtractor={(university, index) =>
  //         `merchant-${university?.merchant?.id ?? ''}-${index}`
  //       }
  //       showsVerticalScrollIndicator={false}
  //       showsHorizontalScrollIndicator={false}
  //       ListEmptyComponent={EmptyViewComponent}
  //     />
  //     // )}
  //     // </View>
  //   );
  // };

  return (
    <SafeScreen
      title={t(title, title) ?? t('MerchantList')}
      displayBackIcon
      displayFilterIcon
      customBackAction={() => {
        navigation.canGoBack()
          ? navigation.goBack()
          : navigation.navigate(Pages.HOME_SCREEN);
      }}>
      {/* letters list */}
      {/* <View>
        {startingLetters && selectedLetter && (
          <FlatList
            style={[
              layout.row,
              borders.rounded_16,
              gutters.padding_5,
              gutters.marginVertical_10,
              gutters.columnGap_5,
            ]}
            horizontal
            data={startingLetters}
            renderItem={({ item, index }) => (
              <View style={[gutters.marginRight_5]}>
                <AlphabetButton
                  letter={item}
                  scrollTo={i => {
                    scrollToLetter(i);

                    scrollToIndex(index);
                  }}
                  selectedChar={selectedLetter}
                />
              </View>
            )}
            keyExtractor={item => item}
          />
        )}
      </View> */}
      <View style={[layout.flex_1]}>
        <FlatList
          ref={scrollRef}
          data={universitiesListState}
          keyExtractor={item => item?.merchant?.id?.toString()}
          nestedScrollEnabled
          style={[
            layout.fullWidth,
            layout.fullHeight,
            layout.relative,
            layout.shrink,
            layout.flex_1,
          ]}
          numColumns={2}
          ItemSeparatorComponent={() => (
            <View style={{ height: moderateScale(12) }} />
          )}
          contentContainerStyle={[gutters.paddingBottom_100]}
          columnWrapperStyle={[
            gutters.marginHorizontal_20,
            gutters.columnGap_12,
          ]}
          onEndReached={handleEndReached}
          renderItem={renderItem}
          onEndReachedThreshold={0.1}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => {
            return (
              <View
                style={[
                  gutters.rowGap_10,
                  gutters.marginLeft_20,
                  gutters.marginBottom_16,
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
                  <BaseText
                    variant={TextVariant.S}
                    color={'bodyGray2'}
                    textAlign={'left'}>
                    Showing {universitiesListState?.length ?? 0}{' '}
                    {title ? t(title, title) : ''}
                  </BaseText>
                </View>
              </View>
            );
          }}
          ListFooterComponent={() => {
            if (!merchantDetailsLoading) {
              return (
                <View>
                  <View style={[styles.container, gutters.marginTop_15]}>
                    <BaseText color={'bodyGray2'} variant={TextVariant.S}>
                      {t('common:list_end')}
                    </BaseText>
                  </View>
                  <View style={[styles.container, gutters.marginTop_15]}>
                    <View style={styles.line} />
                  </View>
                  <View
                    style={[
                      gutters.marginTop_15,
                      gutters.paddingHorizontal_20,
                    ]}>
                    <QuestionCard
                      title={t('home:entity_not_found_title')}
                      description={t('home:entity_not_found_description')}
                      buttonText={t('home:entity_not_found_button_text')}
                      // eslint-disable-next-line @typescript-eslint/no-misused-promises
                      onButtonPress={() => Linking.openURL(`tel:${999999}`)}
                    />
                  </View>
                </View>
              );
            }
            return null;
          }}
          ListEmptyComponent={EmptyViewComponent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={['#0034AF']}
              tintColor={'#0034AF'}
            />
          }
        />
      </View>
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
