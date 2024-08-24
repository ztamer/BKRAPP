import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  TouchableOpacity,
  View,
} from 'react-native';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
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
import { AlphabetButton, DescribedIllustration } from '@/components/molecules';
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

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const { layout, gutters, borders, backgrounds } = useTheme();

  const verticalRef = useRef<FlatList>(null);
  const flatListRefs = useRef<{
    [key: string]: FlatList<MerchantBranchDto> | null;
  }>({});

  const [refreshing, setRefreshing] = useState(false);
  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;
  const [title, setTitle] = useState<string>('');
  const [groupedUniversities, setGroupedUniversities] = useState<{
    [key: string]: MerchantBranchDto[] | null;
  } | null>({});

  const [selectedUniversities, setSelectedUniversities] = useState<{
    [key: string]: MerchantBranchDto[] | null;
  } | null>(null);
  const [curuclim, setCurculm] = useState<string | undefined>(undefined);

  const [startingLetters, setStartingLetters] = useState<string[] | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [, setScrollIndex] = useState<number>(0);
  const [selectedSystem, setSelectedSystem] = useState<number>(0);
  const [educationalSystem, setEducationalSystem] = useState<
    EducationalSystem[] | null
  >(null);

  const universitiesList: MerchantBranchDto[] = useSelector(selectMerchantList);
  const previousSelectedMerchantType = useSelector(selectMerchantSelectedType);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const curriculumList = useSelector(selectMerchantCurriculumList);
  const isLastPage = useSelector(selectMerchantIsLastPage);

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
          statusList: [AccountStatus.PUBLISHED, AccountStatus.UNPUBLISHED],
          curriculum: curuclim,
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
      dispatch(
        getUniversitiesAction({
          body: {
            merchantType: merchantCategory?.key,
            statusList: [AccountStatus.PUBLISHED, AccountStatus.UNPUBLISHED],
            curriculum: curuclim,
          },
          queryParams: {
            page: currentMerchantPage,
            size: 10,
          },
        }),
      );
    }
  }, [curuclim, currentMerchantPage]);

  useEffect(() => {
    if (
      selectedLetter !== '#' &&
      selectedLetter != null &&
      groupedUniversities != null
    ) {
      setSelectedUniversities(groupedUniversities[selectedLetter]);
    }
  }, [selectedLetter, groupedUniversities]);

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

  const updateGroupedUniversities = () => {
    const updatedGroupedUniversities: { [key: string]: MerchantBranchDto[] } =
      {};
    universitiesList?.forEach(university => {
      let firstLetter = '';
      if (i18next.language === Languages.AR && university.branchNameAr) {
        firstLetter = university.branchNameAr?.trim()?.charAt(0);
      } else if (i18next.language === Languages.EN && university.branchNameEn) {
        firstLetter = university.branchNameEn?.trim()?.charAt(0).toUpperCase();
      } else {
        firstLetter = '#';
      }
      if (!updatedGroupedUniversities[firstLetter]) {
        updatedGroupedUniversities[firstLetter] = [];
      }
      updatedGroupedUniversities[firstLetter].push(university);
    });

    setGroupedUniversities(updatedGroupedUniversities);
  };

  useEffect(() => {
    if (universitiesList && universitiesList.length) {
      const startingLetterList = [
        ...new Set(
          universitiesList?.map(university =>
            i18next.language === Languages.AR
              ? university.branchNameAr?.trim()?.charAt(0).toUpperCase()
              : university.branchNameEn?.trim()?.charAt(0).toUpperCase(),
          ),
        ),
      ].sort((a, b) => a.localeCompare(b));

      setStartingLetters(startingLetterList);
      updateGroupedUniversities();
    }
  }, [universitiesList]);

  useEffect(() => {
    if (startingLetters && startingLetters?.length > 0) {
      setSelectedLetter('#');
    }
  }, [startingLetters]);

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

  const renderItem: ListRenderItem<MerchantBranchDto> = ({ item }) => (
    <View style={[layout.halfWidth]}>
      <DescribedIllustration
        key={item.merchant?.id}
        navigateToDetails={() => {
          handleApplyLoanBtn(item);
        }}
        descriptiveText={
          i18next.language === Languages.AR
            ? item.merchant?.nameAr
            : item.merchant?.nameEn
        }
      />
    </View>
  );

  const handleRefresh = () => {
    setRefreshing(true);
    dispatch(resetUniversitiesAction());
    handleQuery(1);
    setRefreshing(false);
  };

  const scrollToLetter = (letter: string, index: number) => {
    setScrollIndex(index);
    setSelectedLetter(letter);
  };

  // useEffect(() => {
  //   if (
  //     startingLetters &&
  //     selectedLetter &&
  //     verticalRef &&
  //     verticalRef.current
  //   ) {
  //     verticalRef.current.scrollToOffset({ animated: true, offset: 0 });
  //   }
  // }, [selectedLetter, startingLetters?.length, scrollIndex, verticalRef]);

  const assignRef = (ref: FlatList<any>, letter: string) => {
    if (ref) {
      flatListRefs.current[letter] = ref;
    }
  };

  const renderHorizontalFlatList = ({ item: letter }: { item: string }) => (
    <View key={letter} style={[layout.fullWidth, layout.relative]}>
      <BaseText variant={TextVariant.H3} textAlign={'center'} line={'through'}>
        {letter}
      </BaseText>
      <FlatList
        ref={ref => {
          if (ref) assignRef(ref, letter);
        }}
        style={[layout.fullWidth, layout.relative]}
        data={groupedUniversities?.[letter]}
        horizontal={false}
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={(university, index) =>
          `merchant-${university?.merchant?.id ?? ''}-${index}`
        }
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={EmptyViewComponent}
      />
    </View>
  );

  const renderSelectedUniversities = ({ item: letter }: { item: string }) => (
    <View key={letter} style={[layout.fullWidth, layout.relative]}>
      <FlatList
        ref={ref => {
          if (ref) assignRef(ref, letter);
        }}
        style={[layout.fullWidth, layout.relative]}
        data={selectedUniversities ?? []}
        horizontal={false}
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={(university, index) =>
          `merchant-${university?.merchant?.id ?? ''}-${index}`
        }
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={EmptyViewComponent}
      />
    </View>
  );

  return (
    <SafeScreen
      title={title ?? t('MerchantList')}
      displayBackIcon
      displayFilterIcon>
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
      <View>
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
              <AlphabetButton
                letter={item}
                scrollTo={i => scrollToLetter(i, index)}
                selectedChar={selectedLetter}
              />
            )}
            keyExtractor={item => item}
          />
        )}
      </View>
      <View style={[layout.flex_1, gutters.paddingHorizontal_10]}>
        {universitiesList && universitiesList?.length > 0 ? (
          <View style={gutters.paddingBottom_5}>
            <BaseText
              variant={TextVariant.S}
              color={'gray200'}
              textAlign={'left'}>
              Showing {universitiesList?.length ?? 0} {title ? t(title) : ''}
            </BaseText>
          </View>
        ) : null}

        {/**vertical merchants list */}
        {selectedLetter !== '#' ? (
          <>
            <BaseText
              variant={TextVariant.H3}
              textAlign={'center'}
              line={'through'}>
              {selectedLetter}
            </BaseText>
            <FlatList
              data={universitiesList}
              keyExtractor={item => item}
              nestedScrollEnabled
              ref={verticalRef}
              style={[
                layout.fullWidth,
                layout.fullHeight,
                layout.relative,
                layout.shrink,
                gutters.marginBottom_40,
              ]}
              contentContainerStyle={[gutters.paddingBottom_100]}
              // onEndReached={handleEndReached}
              renderItem={renderSelectedUniversities}
              onEndReachedThreshold={0.1}
              ListEmptyComponent={EmptyViewComponent}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  colors={['#0034AF']}
                  tintColor={'#0034AF'}
                />
              }
            />
          </>
        ) : (
          <FlatList
            data={startingLetters}
            keyExtractor={item => item}
            nestedScrollEnabled
            ref={verticalRef}
            style={[
              layout.fullWidth,
              layout.fullHeight,
              layout.relative,
              layout.shrink,
              gutters.marginBottom_40,
            ]}
            contentContainerStyle={[gutters.paddingBottom_100]}
            onEndReached={handleEndReached}
            renderItem={renderHorizontalFlatList}
            onEndReachedThreshold={0.1}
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
        )}
      </View>
    </SafeScreen>
  );
};

export default MerchantList;
