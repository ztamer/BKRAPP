import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import {
  MerchantCategories,
  MerchantCategory,
  UniversityDataItem,
} from '@/types/schemas/merchant';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectMerchantIsLastPage,
  selectMerchantList,
  selectMerchantPage,
} from '@/store/localStore/merchantStore/selectors';
import { fetchUniversities } from '@/store/localStore/merchantStore/action';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { DescribedIllustration } from '@/components/molecules';
import { AlphabetButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import SafeScreen from '../../components/template/SafeScreen/SafeScreen';

const MerchantList = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const { t } = useTranslation(['common']);
  const [refreshing, setRefreshing] = useState(false);
  const merchantCategory: MerchantCategory | undefined =
    MerchantCategories.find(cat => {
      return cat.id === route.params?.merchantCategory;
    });
  const [universities, setUniversities] = useState<
    UniversityDataItem[] | null
  >();
  const [title, setTitle] = useState<string>('');
  const universitiesList = useSelector(selectMerchantList);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const isLastPage = useSelector(selectMerchantIsLastPage);
  const startingLetters = [
    ...new Set(
      universitiesList?.map(university =>
        university.name.charAt(0).toUpperCase(),
      ),
    ),
  ].sort((a, b) => a.localeCompare(b));
  const { layout, gutters, borders, common } = useTheme();
  const dispatch = useDispatch();
  const flatListRef = useRef<FlatList<UniversityDataItem> | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string>(
    startingLetters[0],
  );
  useEffect(() => {
    if (merchantCategory) {
      setTitle(
        i18next.language === Languages.AR
          ? merchantCategory.valueAR
          : merchantCategory.valueEn,
      );
    } else {
      setTitle(route.params?.merchantCategory);
    }
  }, [merchantCategory]);
  const handleQuery = () => {
    void fetchUniversities(dispatch, {
      page: 0,
      size: 10,
    });
  };

  useEffect(() => {
    if (!universitiesList) {
      handleQuery();
    } else {
      setUniversities(universitiesList);
    }
  }, [universitiesList]);
  const handleEndReached = () => {
    if (universitiesList && universities && !isLastPage) {
      void fetchUniversities(dispatch, {
        page: currentMerchantPage + 1,
        size: 10,
      });
    }
  };
  const handleApplyLoanBtn = (item: UniversityDataItem) => {
    navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };
  const renderItem: ListRenderItem<UniversityDataItem> = ({ item }) => (
    <DescribedIllustration
      imageLink={item.imagePath}
      key={item.id}
      navigateToDetails={() => {
        handleApplyLoanBtn(item);
      }}
      descriptiveText={
        i18next.language === Languages.AR ? item.titleAR : item.name
      }
    />
  );
  const handleRefresh = () => {
    setRefreshing(true);
    handleQuery();
    setRefreshing(false);
  };
  const scrollToLetter = (letter: string, index: number) => {
    setSelectedLetter(letter);
    if (index !== undefined && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        animated: true,
        index: index ?? 0,
      });
    }
  };
  const groupedUniversities: { [key: string]: UniversityDataItem[] } = {};
  universitiesList?.forEach(university => {
    const firstLetter = university.name.charAt(0).toUpperCase();
    if (!groupedUniversities[firstLetter]) {
      groupedUniversities[firstLetter] = [];
    }
    groupedUniversities[firstLetter].push(university);
  });
  return (
    <SafeScreen title={title ?? t('MerchantList')}>
      <ScrollView style={gutters.marginBottom_80}>
        <FlatList
          style={[
            layout.row,
            borders.rounded_16,
            gutters.padding_10,
            gutters.marginVertical_12,
            gutters.columnGap_5,
            common.bgGray,
          ]}
          horizontal
          data={startingLetters}
          renderItem={({ item, index }) => (
            <AlphabetButton
              letter={item}
              scrollTo={() => scrollToLetter(item, index)}
              selectedChar={selectedLetter}
            />
          )}
          keyExtractor={item => item}
        />
        <View>
          <BaseText
            variant={TextVariant.S}
            color={'gray200'}
            textAlign={'left'}>
            Number of {title} ({universities?.length ?? 0})
          </BaseText>
        </View>
        {startingLetters.map(letter => (
          <View key={letter}>
            <BaseText variant={TextVariant.H3}>{letter}</BaseText>
            <FlatList
              ref={flatListRef}
              data={groupedUniversities[letter]}
              renderItem={renderItem}
              horizontal
              keyExtractor={(university: UniversityDataItem, index: number) =>
                `merchant-${university.id}-${index}`
              }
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
    </SafeScreen>
  );
};
export default MerchantList;
