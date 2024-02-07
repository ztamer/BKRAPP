import React, { useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import ListItem from '@/components/organism/ListItem';
import { getDefaultDateWithTime } from '@/helpers/date-utils';
import { Loans } from '@/__mocks__/loans';
import { Loan } from '@/types/schemas/loan';

const LoansList = ({
  navigation,
}: ApplicationScreenProps<Pages.LOANS_LIST>) => {
  const { fonts, layout, gutters, colors } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const [refreshing, setRefreshing] = useState(false);
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <ListItem
      key={item.loanId}
      title={item.loanType}
      description={`loan amount: ${item.originalAmount} \n loan Status: ${item.status}`}
      date={getDefaultDateWithTime(item.establishmentDate)}
      deleteItem={() => console.log('delete this item ---', item)}
      showDetails={() =>
        navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.loanId })
      }
    />
  );

  const handleRefresh = () => {
    setRefreshing(true);
    // re-invoke API ;
    setRefreshing(false);
  };
  const handleEndReached = () => {
    // get next page of the list
  };
  return (
    <BuisnessProcessWrapper>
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
        <View
          style={[
            layout.row,
            i18next.language === Languages.AR && layout.rowReverse,
          ]}>
          <FlatList
            data={Loans.body.result}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5, gutters.marginBottom_12]}
            keyExtractor={item => `loan-request-${item.loanId}`}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => handleRefresh()}
                colors={[colors.primary]}
                tintColor={'#0034AF'}
              />
            }
            showsVerticalScrollIndicator={false}
            onEndReached={handleEndReached}
            // ListEmptyComponent={() => (
            //   <NoDataFound message={t('NO_DATA_FOUND', { ns: 'common' })} />
            // )}
          />
        </View>
      </View>
    </BuisnessProcessWrapper>
  );
};
export default LoansList;
