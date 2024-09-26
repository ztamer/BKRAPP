import { BaseText } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Spacer } from '@/components/molecules';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, View } from 'react-native';
import EmptyLoansList from './EmptyLoansList';
import { RenderLoanItem } from './LoanItem';
import useGetLoansMethods from './hooks/useGetLoansMethods';

const LoansListLoader = () => {
  const { gutters } = useTheme();
  return (
    <View style={[gutters.rowGap_10]}>
      <SkeletonCard height={moderateScale(10)} width={Dim.getFullWidth() / 2} />
      <View style={[gutters.rowGap_10]}>
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonCard key={index} height={moderateScale(100)} />
        ))}
      </View>
    </View>
  );
};

const LoansList = ({ navigation }: UserLoansScreenProps<Pages.LOANS_LIST>) => {
  const { layout, gutters, colors, fonts } = useTheme();
  const { t } = useTranslation(['loan', 'common']);
  const { isLoanListLoading, activeLoans, handleRefresh } =
    useGetLoansMethods();

  return (
    <SafeScreen
      displayLogo
      title={t('Loan_List_Title')}
      childrenStyle={[gutters.marginHorizontal_20]}>
      {isLoanListLoading ? (
        <View style={[gutters.rowGap_10]}>
          <LoansListLoader />
        </View>
      ) : (
        <View style={[layout.fullWidth, gutters.rowGap_10, layout.flex_1]}>
          {activeLoans && activeLoans?.length > 0 && (
            <BaseText style={[fonts.bold]}>
              {t('due_installments', { x: activeLoans?.length ?? 0 })}
            </BaseText>
          )}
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
            contentContainerStyle={[
              gutters.rowGap_10,
              activeLoans && activeLoans?.length === 0 && layout.flex_1,
            ]}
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
            ListEmptyComponent={EmptyLoansList}
            {...(activeLoans &&
              activeLoans?.length > 0 && {
                ListFooterComponent: <Spacer height={moderateScale(80)} />,
              })}
          />
        </View>
      )}
    </SafeScreen>
  );
};
export default LoansList;
