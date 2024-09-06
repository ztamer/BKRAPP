import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  TouchableOpacity,
  View,
  StyleSheet,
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
import { DescribedIllustration } from '@/components/molecules';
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
import ContactUs from './ContactUs';
import { Direction } from '@/components/molecules/Cards/DescribedIllustration';
// import { BaseTextFlatList } from '@/components/atoms/BaseText/BaseTextFlatList';
// import { moderateScale } from '@/helpers/dim';

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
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
          : merchantCategory.nameEn.charAt(0).toUpperCase() +
              merchantCategory.nameEn.substring(1).toLocaleLowerCase(),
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
          nameEn: 'ALL',
          nameAr: 'ALL',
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
      <View style={[layout.halfWidth]}>
        <DescribedIllustration
          key={item?.merchant?.id}
          navigateToDetails={() => {
            handleApplyLoanBtn(item);
          }}
          direction={Direction.VERTICAL}
          item={item}
        />
      </View>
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
      title={title ?? t('MerchantList')}
      displayBackIcon
      displayFilterIcon
      customBackAction={() => {
        navigation.canGoBack()
          ? navigation.goBack()
          : navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            });
      }}>
      {/* curriculums list */}
      <View>
        {educationalSystem && (
          <FlatList
            horizontal
            data={educationalSystem}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  setSelectedSystem(item.id);
                  setCurculm(item?.nameEn);
                }}
                style={[
                  layout.center,
                  gutters.paddingVertical_10,
                  gutters.paddingHorizontal_16,
                  gutters.marginHorizontal_5,
                  borders.rounded_50,
                  selectedSystem === item.id
                    ? backgrounds.primary
                    : backgrounds.primaryLight500,
                ]}>
                <BaseText
                  variant={TextVariant.M}
                  weight={TextWeight.Bold}
                  color={
                    selectedSystem === item.id ? 'primaryLight' : 'primary'
                  }>
                  {item.nameEn}
                </BaseText>
              </TouchableOpacity>
            )}
            keyExtractor={item => `edu-system-${item.id}`}
          />
        )}
      </View>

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
      <View style={[layout.flex_1, gutters.paddingHorizontal_10]}>
        <View style={gutters.padding_10}>
          <BaseText
            variant={TextVariant.S}
            color={'gray200'}
            textAlign={'left'}>
            Showing {universitiesListState?.length ?? 0} {title ? t(title) : ''}
          </BaseText>
        </View>

        <FlatList
          data={universitiesListState}
          // keyExtractor={item => item?.merchant?.id}
          nestedScrollEnabled
          ref={scrollRef}
          style={[
            layout.fullWidth,
            layout.fullHeight,
            layout.relative,
            layout.shrink,
            layout.flex_1,
            gutters.marginBottom_40,
          ]}
          numColumns={2}
          contentContainerStyle={[gutters.paddingBottom_100]}
          onEndReached={handleEndReached}
          renderItem={renderItem}
          onEndReachedThreshold={0.1}
          // eslint-disable-next-line consistent-return
          ListFooterComponent={() => {
            if (!merchantDetailsLoading) {
              return (
                <View>
                  <View style={[styles.container, gutters.marginTop_15]}>
                    <View style={styles.line} />
                  </View>
                  <View style={[gutters.marginTop_15, gutters.padding_10]}>
                    <ContactUs />
                  </View>
                </View>
              );
            }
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
