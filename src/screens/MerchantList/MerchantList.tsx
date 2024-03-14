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
  selectMerchantIsLastPage,
  selectMerchantList,
  selectMerchantPage,
  selectMerchantSelectedType,
} from '@/store/localStore/merchantStore/selectors';
import {
  getMerchantCurrentPageAction,
  getUniversitiesAction,
  setSelectedMerchantTypeAction,
} from '@/store/localStore/merchantStore/action';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { AlphabetButton, DescribedIllustration } from '@/components/molecules';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { IMerchantType, MerchantBranchDto } from '@/types/schemas/merchant';
import SafeScreen from '../../components/template/SafeScreen/SafeScreen';

export type EducationalSystem = {
  id: number;
  nameEn: string;
  nameAr: string;
};
const EducationalSystemMock: EducationalSystem[] = [
  { id: 0, nameEn: 'ALL', nameAr: 'ALL' },
  { id: 1, nameEn: 'American', nameAr: 'American' },
  { id: 2, nameEn: 'British', nameAr: 'British' },
  {
    id: 3,
    nameEn: 'French',
    nameAr: 'French',
  },
  {
    id: 4,
    nameEn: 'IB - International Baccalaureate',
    nameAr: 'IB - International Baccalaureate',
  },
];
const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const { t } = useTranslation(['common']);
  const [refreshing, setRefreshing] = useState(false);
  const merchantCategory: IMerchantType | undefined =
    route.params?.merchantCategory;
  const [universities, setUniversities] = useState<
    MerchantBranchDto[] | null
  >();
  const [title, setTitle] = useState<string>('');
  const universitiesList: MerchantBranchDto[] = useSelector(selectMerchantList);
  const previousSelectedMerchantType = useSelector(selectMerchantSelectedType);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const isLastPage = useSelector(selectMerchantIsLastPage);
  const { layout, gutters, borders, common } = useTheme();
  const dispatch = useDispatch();
  const verticalRef = useRef<ScrollView>(null);
  const flatListRefs = useRef<{
    [key: string]: FlatList<MerchantBranchDto> | null;
  }>({});
  const [groupedUniversities, setGroupedUniversities] = useState<{
    [key: string]: MerchantBranchDto[] | null;
  }>({});
  const [startingLetters, setStartingLetters] = useState<string[] | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [scrollIndex, setScrollIndex] = useState<number>(0);
  const [selectedSystem, setSelectedSystem] = useState<number>(0);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [educationalSystem, setEducationalSystem] = useState<
    EducationalSystem[]
  >(EducationalSystemMock);
  useEffect(() => {
    if (merchantCategory) {
      setTitle(
        i18next.language === Languages.AR
          ? merchantCategory.valueAr
          : merchantCategory.valueEn,
      );
      if (previousSelectedMerchantType !== merchantCategory) {
        dispatch(setSelectedMerchantTypeAction(merchantCategory));
        handleQuery();
      }
    } else {
      handleQuery();
    }
  }, [merchantCategory, previousSelectedMerchantType]);
  const handleQuery = () => {
    dispatch(
      getUniversitiesAction({
        filters: [
          {
            key: 'branchType',
            operator: 'EQUAL',
            value: merchantCategory?.id,
          },
        ],
        page: currentMerchantPage,
        size: 10,
      }),
    );
  };

  useEffect(() => {
    if (!universitiesList) {
      handleQuery();
    } else {
      setUniversities(universitiesList);
    }
  }, [universitiesList]);
  const updateGroupedUniversities = () => {
    const updatedGroupedUniversities: { [key: string]: MerchantBranchDto[] } =
      {};
    universities?.forEach(university => {
      let firstLetter = '';
      if (i18next.language === Languages.AR && university.descriptionAr) {
        firstLetter = university.descriptionAr.charAt(0);
      } else if (
        i18next.language === Languages.EN &&
        university.descriptionEn
      ) {
        firstLetter = university.descriptionEn.charAt(0).toUpperCase();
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
    if (universities && universities.length) {
      if (i18next.language === Languages.AR) {
        setStartingLetters(
          [
            ...new Set(
              universities?.map(university =>
                university.descriptionAr.charAt(0).toUpperCase(),
              ),
            ),
          ].sort((a, b) => a.localeCompare(b)),
        );
      } else {
        setStartingLetters(
          [
            ...new Set(
              universities?.map(university =>
                university.descriptionEn.charAt(0).toUpperCase(),
              ),
            ),
          ].sort((a, b) => a.localeCompare(b)),
        );
      }
      updateGroupedUniversities();
    }
  }, [universities]);
  useEffect(() => {
    if (startingLetters && startingLetters?.length > 0) {
      setSelectedLetter(startingLetters[0]);
    }
  }, [startingLetters]);
  const handleEndReached = () => {
    if (universitiesList && universities && !isLastPage) {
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
                  gutters.padding_10,
                  gutters.marginHorizontal_5,
                  borders.rounded_8,
                  selectedSystem === item.id
                    ? common.backgroundBlue
                    : common.backgroundWhite,
                ]}>
                <BaseText
                  variant={TextVariant.M}
                  color={selectedSystem === item.id ? 'light' : 'dark'}>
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
              gutters.marginVertical_20,
              gutters.columnGap_5,
              common.bgGray,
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
            Number of {title} ({universities?.length ?? 0})
          </BaseText>
        </View>
        <ScrollView nestedScrollEnabled ref={verticalRef} style={layout.shrink}>
          {startingLetters &&
            groupedUniversities &&
            startingLetters.map(letter => (
              <View key={letter}>
                <BaseText variant={TextVariant.H3}>{letter}</BaseText>
                <FlatList
                  ref={(ref: FlatList<MerchantBranchDto>) => {
                    assignRef(ref, letter);
                  }}
                  data={groupedUniversities[letter]}
                  renderItem={renderItem}
                  horizontal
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
