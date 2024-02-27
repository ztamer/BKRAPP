import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { UniversityDataItem } from '@/types/schemas/merchant';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectMerchantIsLastPage,
  selectMerchantList,
  selectMerchantPage,
} from '@/store/localStore/merchantStore/selectors';
import { fetchUniversities } from '@/store/localStore/merchantStore/action';
import { OrganizationCard } from '@/components/organism';

const MerchantList = ({
  navigation,
}: ApplicationScreenProps<Pages.MERCHANT_LIST>) => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const [refreshing, setRefreshing] = useState(false);

  const [universities, setUniversities] = useState<
    UniversityDataItem[] | null
  >();
  const universitiesList = useSelector(selectMerchantList);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const isLastPage = useSelector(selectMerchantIsLastPage);
  const dispatch = useDispatch();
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
    navigation.navigate(Pages.ORGANIZATION_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };
  const renderItem: ListRenderItem<UniversityDataItem> = ({ item }) => (
    <OrganizationCard
      key={item.id}
      item={item}
      handleDetails={() => handleApplyLoanBtn(item)}
    />
  );
  const handleRefresh = () => {
    setRefreshing(true);
    handleQuery();
    setRefreshing(false);
  };
  return (
    <BusinessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text
          style={[
            fonts.size_32,
            fonts.bold,
            fonts.dark,
            gutters.marginBottom_24,
          ]}>
          {t('Loan_List_Title')}
        </Text>
        {universities && (
          <FlatList
            data={universities}
            renderItem={renderItem}
            keyExtractor={item => `merchant-${item.id}`}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => handleRefresh()}
                colors={['#0034AF']}
                tintColor={'#0034AF'}
              />
            }
            showsVerticalScrollIndicator={false}
            onEndReached={handleEndReached}
          />
        )}
      </View>
    </BusinessProcessWrapper>
  );
};
export default MerchantList;
