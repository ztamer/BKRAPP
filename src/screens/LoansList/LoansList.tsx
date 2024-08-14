import React, { useState } from 'react';
import { FlatList, ListRenderItem, RefreshControl, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import ListItem from '@/components/organism/ListItem';
import { Loans } from '@/__mocks__/loans';
import { Loan } from '@/types/schemas/loan';
import { NoDataFound } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { LoggerService } from '@platform/rise-frontend-core';

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const loansSteps: StepsProp = [
    { status: 'current' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
  ];
  const { layout, gutters, colors } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const [refreshing, setRefreshing] = useState(false);
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <ListItem
      key={item.id}
      item={item}
      deleteItem={() => LoggerService.log('delete this item ---', item)}
      showDetails={() =>
        navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.id })
      }
      stepper={loansSteps}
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
    <SafeScreen title={t('Loan_List_Title')}>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <View
          style={[
            layout.row,
            i18next.language === Languages.AR && layout.rowReverse,
          ]}>
          <FlatList
            data={Loans.body.result}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5, gutters.marginBottom_12]}
            keyExtractor={item => `loan-request-${item.id}`}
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
            /* eslint-disable-next-line react/no-unstable-nested-components */
            ListEmptyComponent={() => (
              <NoDataFound message={t('common:NO_DATA_FOUND')} />
            )}
          />
        </View>
      </View>
    </SafeScreen>
  );
};
export default LoansList;
