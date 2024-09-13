import { BaseText } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { NoDataFound, Spacer } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { LoanModule } from '@/store/localStore';
import {
  getLoanItemAction,
  getLoansListAction,
} from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';
import { DetailedFinanceRequest } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import React, { useEffect, useMemo } from 'react';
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

const LoansListLoader = () => {
  const { gutters } = useTheme();
  return (
    <View style={[gutters.rowGap_10, gutters.marginHorizontal_20]}>
      <SkeletonCard height={moderateScale(10)} width={Dim.getFullWidth() / 2} />
      <View style={[gutters.rowGap_10]}>
        {Array.from({ length: 2 }).map((_, index) => (
          <SkeletonCard key={index} height={moderateScale(100)} />
        ))}
      </View>
    </View>
  );
};

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const { layout, gutters, colors, fonts, common } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const isLoanListLoading = useSelector(
    LoanModule.selectors.getLoansListLoaderSelector,
  );

  const triggerGetLoansList = (nid: string) => {
    dispatch(
      getLoansListAction({
        nid,
      }),
    );
  };

  useEffect(() => {
    if (currentUser && currentUser.userApp.user.identityNumber) {
      triggerGetLoansList(currentUser.userApp.user.identityNumber);
    }
  }, [currentUser?.userApp?.user?.identityNumber]);

  const pastLoans = useMemo(
    () => loansList?.filter(loan => !loan?.loans[0]?.active),
    [loansList?.length],
  );

  const activeLoans = useMemo(
    () => loansList?.filter(loan => loan?.loans[0]?.active),
    [loansList?.length],
  );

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
        showDetails={itemData => {
          if (!itemData) return;
          dispatch(getLoanItemAction(itemData));
          navigation.navigate(Pages.LOAN_DETAILS);
        }}
        stepper={loansSteps}
        itemStyle={[gutters.marginHorizontal_0]}
      />
    );
  };
  const handleRefresh = () => {
    if (currentUser && currentUser.userApp.user.identityNumber) {
      triggerGetLoansList(currentUser.userApp.user.identityNumber);
    }
  };

  return (
    <SafeScreen displayLogo title={t('Loan_List_Title')}>
      {isLoanListLoading ? (
        <View style={[gutters.rowGap_10]}>
          <LoansListLoader />
          <LoansListLoader />
        </View>
      ) : (
        <ScrollView contentContainerStyle={[gutters.rowGap_20]}>
          <View style={[layout.fullWidth, gutters.rowGap_10]}>
            <BaseText style={[fonts.bold, gutters.paddingHorizontal_20]}>
              {t('due_installments', { x: activeLoans?.length ?? 0 })}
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
                  refreshing={isLoanListLoading}
                  onRefresh={() => handleRefresh()}
                  colors={[colors.primary]}
                  tintColor={'#0034AF'}
                />
              }
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={() => (
                <NoDataFound message={t('common:NO_DATA_FOUND')} />
              )}
            />
          </View>
          <View
            style={[common.dividerLarge, layout.fullWidth, gutters.marginTop_5]}
          />
          <View style={[layout.fullWidth, gutters.rowGap_10]}>
            <BaseText style={[fonts.bold, gutters.paddingHorizontal_15]}>
              {t('past_loans', { x: pastLoans?.length ?? 0 })}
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
              ListFooterComponent={() => <Spacer height={moderateScale(80)} />}
              ListEmptyComponent={() => (
                <NoDataFound message={t('common:NO_DATA_FOUND')} />
              )}
            />
          </View>
        </ScrollView>
      )}
    </SafeScreen>
  );
};
export default LoansList;
