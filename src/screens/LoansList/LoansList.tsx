import { BaseText } from '@/components/atoms';
import { NoDataFound, Spacer } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { getLoansListAction } from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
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
import { useDispatch, useSelector } from 'react-redux';
import LoanItem from './LoanItem';
import { ILoan } from '@/store/localStore/loanStore/types';

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const { layout, gutters, colors, fonts, common } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);
  const data = loansList[0].detailedFinanceRequests?.[0];
  const [refreshing, setRefreshing] = useState(false);
  const renderLoanItem: ListRenderItem<ILoan> = ({ item }) => {
    const loansSteps: StepsProp = Array.from({
      length: item?.loanSchedule?.length ?? 0 ?? 0,
    }).map((_, index) => ({
      status:
        index + 1 <=
        (item?.loanSchedule?.length ?? 0) - (data?.monthsRemaining ?? 0)
          ? 'current'
          : 'future',
    }));

    return (
      <LoanItem
        key={item.financeReqId}
        itemData={{
          ...item,
          paidInstallments:
            (item?.loanSchedule?.length ?? 0) - (data?.monthsRemaining ?? 0),
          totalInstallments: item?.loanSchedule?.length,
        }}
        deleteItem={() => LoggerService.log('delete this item ---', item)}
        showDetails={() =>
          navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.financeReqId })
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

  return (
    <SafeScreen title={t('Loan_List_Title')}>
      <ScrollView contentContainerStyle={[gutters.rowGap_10]}>
        <View style={[layout.fullWidth, gutters.rowGap_10]}>
          <BaseText style={[fonts.bold, gutters.paddingHorizontal_15]}>
            {t('due_installments', { x: 3 })}
          </BaseText>
          <FlatList
            scrollEnabled
            data={data?.loans?.filter(loan => loan?.active) as ILoan[]}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item => `loan-request-${item?.financeReqId}`}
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
            data={data?.loans?.filter(loan => !loan?.active) as ILoan[]}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item => `loan-request-${item?.financeReqId}`}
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
