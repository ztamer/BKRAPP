import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  ScrollView,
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
import SafeScreen from '@/components/template/SafeScreen/SafeScreen';
import { SEARCH_OPERATOR_ENUM } from '@/types/schemas/filter';

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const { layout, gutters, borders, backgrounds } = useTheme();

  const merchantsFetched = useRef(false);
  const verticalRef = useRef<ScrollView>(null);
  const flatListRefs = useRef<{
    [key: string]: FlatList<MerchantBranchDto> | null;
  }>({});

  const [refreshing, setRefreshing] = useState(false);
  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;
  const [title, setTitle] = useState<string>('');
  const [groupedUniversities, setGroupedUniversities] = useState<{
    [key: string]: MerchantBranchDto[] | null;
  }>({});
  const [startingLetters, setStartingLetters] = useState<string[] | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [scrollIndex, setScrollIndex] = useState<number>(0);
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
      if (previousSelectedMerchantType !== merchantCategory) {
        dispatch(setSelectedMerchantTypeAction(merchantCategory));
        handleQuery();
      }
    }
  }, [merchantCategory, previousSelectedMerchantType]);

  const handleQuery = () => {
    dispatch(
      getUniversitiesAction({
        filters: [
          {
            key: 'branchType',
            operator: SEARCH_OPERATOR_ENUM.EQUAL,
            value: merchantCategory?.key,
          },
        ],
        page: currentMerchantPage,
        size: 20,
      }),
    );
  };

  useEffect(() => {
    if (!merchantsFetched.current) {
      dispatch(getMerchantCurrentPageAction(1));
      handleQuery();
      merchantsFetched.current = true;
    }
    return () => {
      merchantsFetched.current = false;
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
      if (i18next.language === Languages.AR && university.descriptionAr) {
        firstLetter = university.descriptionAr?.charAt(0);
      } else if (
        i18next.language === Languages.EN &&
        university.descriptionEn
      ) {
        firstLetter = university.descriptionEn?.charAt(0).toUpperCase();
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
      if (i18next.language === Languages.AR) {
        setStartingLetters(
          [
            ...new Set(
              universitiesList?.map(university =>
                university.descriptionAr?.charAt(0).toUpperCase(),
              ),
            ),
          ].sort((a, b) => a.localeCompare(b)),
        );
      } else {
        setStartingLetters(
          [
            ...new Set(
              universitiesList?.map(university =>
                university.descriptionEn?.charAt(0).toUpperCase(),
              ),
            ),
          ].sort((a, b) => a.localeCompare(b)),
        );
      }
      updateGroupedUniversities();
    }
  }, [universitiesList]);

  useEffect(() => {
    if (startingLetters && startingLetters?.length > 0) {
      setSelectedLetter(startingLetters[0]);
    }
  }, [startingLetters]);

  const handleEndReached = () => {
    if (universitiesList && universitiesList && !isLastPage) {
      dispatch(getMerchantCurrentPageAction(currentMerchantPage + 1));
      handleQuery();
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
    handleQuery();
    setRefreshing(false);
  };

  const scrollToLetter = (letter: string, index: number) => {
    setScrollIndex(index);
    setSelectedLetter(letter);
  };

  useEffect(() => {
    if (
      startingLetters &&
      selectedLetter &&
      verticalRef &&
      verticalRef.current
    ) {
      verticalRef.current.scrollTo({
        x: 0,
        y: scrollIndex * 100,
        animated: true,
      });
    }
  }, [selectedLetter, startingLetters, scrollIndex, verticalRef]);

  const assignRef = (ref: FlatList<any>, letter: string) => {
    if (ref) {
      flatListRefs.current[letter] = ref;
    }
  };

  return (
    <SafeScreen
      title={title ?? t('MerchantList')}
      displayBackIcon
      displayFilterIcon>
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
      <View style={layout.flex_1}>
        <View>
          <BaseText
            variant={TextVariant.S}
            color={'gray200'}
            textAlign={'left'}>
            Number of {title} ({universitiesList?.length ?? 0})
          </BaseText>
        </View>
        <ScrollView
          nestedScrollEnabled
          ref={verticalRef}
          style={[
            layout.fullWidth,
            layout.relative,
            layout.shrink,
            gutters.marginBottom_40,
          ]}>
          {startingLetters &&
            groupedUniversities &&
            startingLetters.map(letter => (
              <View key={letter} style={[layout.fullWidth, layout.relative]}>
                <BaseText
                  variant={TextVariant.H3}
                  textAlign={'center'}
                  line={'through'}>
                  {letter}
                </BaseText>
                <FlatList
                  ref={(ref: FlatList<MerchantBranchDto>) => {
                    assignRef(ref, letter);
                  }}
                  style={[layout.fullWidth, layout.relative]}
                  data={groupedUniversities[letter]}
                  horizontal={false}
                  numColumns={2}
                  renderItem={renderItem}
                  keyExtractor={(
                    university: MerchantBranchDto,
                    index: number,
                  ) => `merchant-${university?.merchant?.id ?? ''}-${index}`}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={handleRefresh}
                      colors={['#0034AF']}
                      tintColor={'#0034AF'}
                    />
                  }
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  onEndReached={handleEndReached}
                />
              </View>
            ))}
        </ScrollView>
      </View>
    </SafeScreen>
  );
};

export default MerchantList;
