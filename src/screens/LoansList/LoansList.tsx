import { BaseText } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { NoDataFound, Spacer } from '@/components/molecules';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, ScrollView, View } from 'react-native';
import { RenderLoanItem } from './LoanItem';
import useGetLoansMethods from './hooks/useGetLoansMethods';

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
  const { isLoanListLoading, activeLoans, pastLoans, handleRefresh } =
    useGetLoansMethods();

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
              renderItem={({ item }) => {
                return (
                  <RenderLoanItem
                    item={item}
                    onPressViewDetails={() => {
                      navigation.navigate(Pages.LOAN_DETAILS);
                    }}
                  />
                );
              }}
              contentContainerStyle={[gutters.rowGap_5]}
              keyExtractor={item =>
                `loan-request-${item?.loans[0]?.financeReqId}-${Math.random()}`
              }
              refreshControl={
                <RefreshControl
                  refreshing={isLoanListLoading}
                  onRefresh={handleRefresh}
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
              renderItem={({ item }) => {
                return (
                  <RenderLoanItem
                    item={item}
                    onPressViewDetails={() => {
                      navigation.navigate(Pages.LOAN_DETAILS);
                    }}
                  />
                );
              }}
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
