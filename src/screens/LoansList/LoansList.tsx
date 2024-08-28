import { BaseText } from '@/components/atoms';
import { NoDataFound, Spacer } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { LoanData } from '@/types/schemas/loan';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import LoanItem from './LoanItem';
import { useDispatch, useSelector } from 'react-redux';
import { getLoansListAction } from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';

const mockData: LoanData[] = [
  {
    loanId: '12345',
    dueDate: new Date().toDateString(),
    status: 'DUE',
    dueAmount: '1234',
    paidInstallments: '4',
    totalInstallments: '6',
    paidAmount: '12312',
    active: true,
  },
  {
    loanId: '1235',
    dueDate: new Date().toDateString(),
    status: 'OVERDUE',
    dueAmount: '134',
    paidInstallments: '2',
    totalInstallments: '4',
    paidAmount: '12312',
    active: true,
  },
  {
    loanId: '12155',
    dueDate: new Date().toDateString(),
    status: 'PAID',
    dueAmount: '134',
    paidInstallments: '2',
    totalInstallments: '4',
    paidAmount: '12312',
    active: true,
  },
  {
    loanId: '1d2151',
    dueDate: new Date().toDateString(),
    status: 'PAID',
    dueAmount: '134',
    paidInstallments: '2',
    totalInstallments: '4',
    paidAmount: '12312',
    active: false,
  },
];

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const { layout, gutters, colors, fonts, common } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);
  const [refreshing, setRefreshing] = useState(false);
  const renderLoanItem: ListRenderItem<LoanData> = ({ item }) => {
    const loansSteps: StepsProp = Array.from({
      length: +(item?.totalInstallments ?? 0) ?? 0,
    }).map((_, index) => ({
      status:
        index + 1 <= +(item?.paidInstallments ?? 0) ?? 0 ? 'current' : 'future',
    }));

    return (
      <LoanItem
        key={item.loanId}
        itemData={item}
        deleteItem={() => LoggerService.log('delete this item ---', item)}
        showDetails={() =>
          navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.loanId })
        }
        stepper={loansSteps}
        itemStyle={[gutters.marginHorizontal_0]}
      />
    );
  };
  const handleRefresh = () => {
    setRefreshing(true);
    // re-invoke API ;
    setRefreshing(false);
  };
  const handleEndReached = () => {
    // get next page of the list
  };

  useEffect(() => {
    dispatch(getLoansListAction());
  }, []);

  console.log('loansList', loansList);
  return (
    <SafeScreen title={t('Loan_List_Title')}>
      <ScrollView contentContainerStyle={[gutters.rowGap_10]}>
        <View style={[layout.fullWidth, gutters.rowGap_10]}>
          <BaseText style={[fonts.bold, gutters.paddingHorizontal_15]}>
            {t('due_installments', { x: 3 })}
          </BaseText>
          <FlatList
            scrollEnabled
            data={mockData?.filter(data => data?.active)}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item => `loan-request-${item?.loanId}`}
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
            ListEmptyComponent={() => (
              <NoDataFound message={t('common:NO_DATA_FOUND')} />
            )}
            ListFooterComponent={() => (
              <View
                style={[
                  common.dividerLarge,
                  gutters.marginTop_20,
                  layout.fullWidth,
                ]}
              />
            )}
          />
        </View>
        <View style={[layout.fullWidth, gutters.rowGap_10]}>
          <BaseText style={[fonts.bold, gutters.paddingHorizontal_15]}>
            {t('past_loans', { x: 1 })}
          </BaseText>
          <FlatList
            scrollEnabled
            data={mockData?.filter(data => !data?.active)}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item => `loan-request-${item?.loanId}`}
            showsVerticalScrollIndicator={false}
            onEndReached={handleEndReached}
            ListFooterComponent={() => <Spacer height={moderateScale(80)} />}
          />
        </View>
      </ScrollView>
    </SafeScreen>
  );
};
export default LoansList;
