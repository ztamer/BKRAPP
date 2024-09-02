import { BaseText } from '@/components/atoms';
import { NoDataFound, Spacer } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import {
  getLoanItemAction,
  getLoansListAction,
} from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';
import { DetailedFinanceRequest } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useMemo, useState } from 'react';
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

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const { layout, gutters, colors, fonts, common } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);
  const data = loansList?.detailedFinanceRequests;
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(getLoansListAction());
  }, []);

  const pastLoans = useMemo(
    () => data?.filter(loan => !loan?.loans[0]?.active),
    [data?.length],
  );

  const activeLoans = useMemo(
    () => data?.filter(loan => loan?.loans[0]?.active),
    [data?.length],
  );

  if (!data) return null;
  const renderLoanItem: ListRenderItem<DetailedFinanceRequest> = ({ item }) => {
    const loansSteps: StepsProp = Array.from({
      length: item?.loans[0]?.loanSchedule?.length ?? 0 ?? 0,
    }).map((_, index) => ({
      status:
        index + 1 <=
        (item?.loans[0]?.loanSchedule?.length ?? 0) -
          (item?.monthsRemaining ?? 0)
          ? 'current'
          : 'future',
    }));

    return (
      <LoanItem
        key={item?.loans[0]?.financeReqId}
        itemData={{
          ...item,
          paidInstallments:
            (item?.loans[0]?.loanSchedule?.length ?? 0) -
            (item?.monthsRemaining ?? 0),
          totalInstallments: item?.loans[0]?.loanSchedule?.length,
          loansSteps,
        }}
        deleteItem={() => LoggerService.log('delete this item ---', item)}
        showDetails={itemData => {
          if (!itemData) return;
          dispatch(getLoanItemAction({ ...itemData }));
          navigation.navigate(Pages.LOAN_DETAILS);
        }}
        stepper={loansSteps}
        itemStyle={[gutters.marginHorizontal_0]}
      />
    );
  };
  const handleRefresh = () => {
    setRefreshing(true);
    // re-invoke API ;²
    setRefreshing(false);
  };
  const handleEndReached = () => {
    // get next page of the list
  };

  return (
    <SafeScreen title={t('Loan_List_Title')}>
      <ScrollView contentContainerStyle={[gutters.rowGap_10]}>
        <View style={[layout.fullWidth, gutters.rowGap_10]}>
          <BaseText style={[fonts.bold, gutters.paddingHorizontal_15]}>
            {t('due_installments', { x: activeLoans?.length })}
          </BaseText>
          <FlatList
            scrollEnabled
            data={activeLoans}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item =>
              `loan-request-${item?.loans[0]?.financeReqId}-${Math.random()}`
            }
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
            {t('past_loans', { x: pastLoans?.length })}
          </BaseText>
          <FlatList
            scrollEnabled
            data={pastLoans}
            renderItem={renderLoanItem}
            contentContainerStyle={[gutters.rowGap_5]}
            keyExtractor={item =>
              `loan-request-${item?.loans[0]?.financeReqId}-${Math.random()}`
            }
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
