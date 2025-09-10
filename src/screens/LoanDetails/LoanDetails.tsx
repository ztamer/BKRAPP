import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { InstallmentStatusIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import Stepper, { StepsProp } from '@/components/molecules/Stepper';
import { InstallmentItem } from '@/components/organism';
import { SafeScreen } from '@/components/template';
import { Navigator, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency, formatNumber } from '@/helpers/utils';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import LoanAccordionDetails from './LoanAcordionDetails';
import { CurrentUser } from '@/types/schemas/types';
import { useSelector } from 'react-redux';
import { AuthModule } from '@/store/localStore';
import { useIsFocused } from '@react-navigation/native';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { TFunction } from 'i18next';
import {
  DetailedFinanceRequest,
  LoanSchedule,
} from '@/store/localStore/loanStore/types';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';

export const getDueStatus = (
  item:
    | (LoanSchedule & {
        dueDays?: number;
      })
    | (DetailedFinanceRequest & {
        paidInstallments: number;
        totalInstallments: number;
        loansSteps: StepsProp;
      }),
  t: TFunction,
): string => {
  const dueDays = Math.abs(item?.dueDays ?? 0);
  const status = 'status' in item ? item.status : item.currentStatus;

  switch (status) {
    case InstallmentStatus.OVERDUE:
      return `${String(t('overdue'))} ${formatNumber(dueDays)} ${String(
        t('ago'),
      )}`;
    case InstallmentStatus.DUE:
    case InstallmentStatus.GRACE_PERIOD:
      return `${String(t('due'))} ${String(t('in'))} ${formatNumber(
        dueDays,
      )} ${String(t('d'))}`;
    case InstallmentStatus.UPCOMING:
      return String(t('upcoming'));
    case InstallmentStatus.PAID:
      return String(t('paid'));
    default:
      return 'N/A'; // Handle unexpected status values
  }
};

const LoanDetails = ({ navigation }: AppScreenProps<Pages.LOAN_DETAILS>) => {
  const { layout, fonts, borders, colors, gutters, common, backgrounds } =
    useTheme();
  const {
    loanInstallments,
    isLoanActive,
    selectedLoanItem,
    isEarlySettlement,
  } = useLoanInstallments();
  const { handleRefresh } = useGetLoansMethods();

  const { t } = useTranslation(['loan', 'process']);
  const isFocused = useIsFocused();
  const { isUserAuthenticated } = useCurrentUser();
  const { isRTL } = useLanguageOrientation();

  const { triggerGetEarlySettlementDetails, isEarlySettlementDetailsLoading } =
    useGetLoansMethods();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  const statusColor = {
    DUE: colors.alertingOrange,
    GRACE_PERIOD: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primary,
    FULLY_PAID: colors.primary,
    UPCOMING: colors.grayLight,
  };

  const handlePayBtn = (loanId: number | undefined) => () => {
    if (!loanId && !selectedLoanItem) return;
    navigation.navigate(Navigator.PAYMENT, {
      screen: Pages.MAKE_PAYMENT,
    });
  };

  useEffect(() => {
    if (isEarlySettlement && selectedLoanItem?.loans[0]?.cuAccountID) {
      triggerGetEarlySettlementDetails(selectedLoanItem?.loans[0]?.cuAccountID);
    }
  }, [isEarlySettlement, selectedLoanItem?.loans[0]?.cuAccountID]);

  useEffect(() => {
    if (
      isUserAuthenticated &&
      currentUser?.userApp?.user?.identityNumber &&
      isFocused
    ) {
      handleRefresh();
    }
  }, [currentUser, isUserAuthenticated, isFocused]);

  if (!selectedLoanItem) return <View />;

  return (
    <SafeScreen
      title={t('process:LOAN_DETAILS.title')}
      style={
        selectedLoanItem?.currentStatus === InstallmentStatus?.PAID
          ? backgrounds.primaryLight100
          : backgrounds.primaryLimeLight
      }
      displayBackIcon>
      <ScrollView style={layout.flex_1} showsVerticalScrollIndicator={false}>
        <View
          style={[
            backgrounds.light,
            borders.roundedTopEnd_20,
            borders.roundedTopStart_20,
            gutters.marginTop_80,
            gutters.rowGap_10,
          ]}>
          <View
            style={[
              gutters.marginHorizontal_20,
              borders.rounded_20,
              backgrounds.light,
              styles.boxShadow,
              layout.justifyBetween,
              gutters.padding_15,
              gutters.negative_marginTop_80,
              layout.crop,
              gutters.paddingHorizontal_10,
            ]}>
            <View style={[layout.shrink, gutters.rowGap_20]}>
              <View style={[gutters.rowGap_10]}>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    layout.justifyBetween,
                    gutters.marginHorizontal_10,
                  ]}>
                  <View
                    style={{
                      flexDirection: isRTL ? 'column-reverse' : 'column',
                    }}>
                    <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                      {formatCurrency(selectedLoanItem?.totalRequestedAmount)}
                    </BaseText>
                    <BaseText variant={TextVariant.M} color={'gray500'}>
                      {t('loan_details.total_amount')}
                    </BaseText>
                  </View>

                  <View
                    style={{
                      flexDirection: isRTL ? 'column-reverse' : 'column',
                    }}>
                    <BaseText
                      variant={TextVariant.M}
                      weight={TextWeight.Bold}
                      style={[fonts.textRight]}>
                      {formatCurrency(selectedLoanItem?.totalOwing)}
                    </BaseText>
                    <BaseText variant={TextVariant.M} color={'gray500'}>
                      {t('loan_details.total_remaining')}
                    </BaseText>
                  </View>
                </View>

                <View>
                  <Stepper steps={selectedLoanItem?.loansSteps} isLoanCard />
                  <View
                    style={{
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                      alignItems: 'flex-end',
                      columnGap: 5,
                      marginTop: 5,
                      marginHorizontal: 10,
                    }}>
                    <Text
                      style={{
                        fontFamily: isRTL
                          ? FontFamilyTypeAR.primaryBold
                          : FontFamilyTypeEN.primaryBold,
                        color: '#2C2C2C',
                      }}>
                      {formatNumber(selectedLoanItem?.paidInstallments)}{' '}
                      {t('loan_details.of')}{' '}
                      {formatNumber(selectedLoanItem?.totalInstallments)}
                    </Text>
                    <Text
                      style={[
                        gutters.paddingTop_5,
                        {
                          fontFamily: isRTL
                            ? FontFamilyTypeAR.primary
                            : FontFamilyTypeEN.primary,
                          color: '#565656',
                        },
                      ]}>
                      {t('loan_details.installments_paid')?.toLowerCase()} (
                      {formatCurrency(selectedLoanItem?.totalPaid, true)}{' '}
                      {t('loan_details.EGP/mo')})
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  layout.justifyBetween,
                  gutters.paddingHorizontal_10,
                ]}>
                <View>
                  <BaseText
                    variant={TextVariant.M}
                    textAlign={isRTL ? 'right' : 'left'}>
                    {`${t('loan_details.due_amount')} ${formatDateWithLocale(
                      selectedLoanItem?.nextRepaymentDate,
                      isRTL,
                      'DD MMM',
                    )}`}
                  </BaseText>
                  <View
                    style={[
                      layout.rowHCenter,
                      isRTL && layout.rowReverse,
                      layout.itemsEnd,
                      gutters.columnGap_5,
                    ]}>
                    <BaseText
                      variant={TextVariant.XL}
                      style={[
                        fonts.bold,
                        fonts.textLeft,
                        layout.selfStart,
                        fonts.size_40,
                      ]}>
                      {formatCurrency(
                        selectedLoanItem?.nextRepaymentAmount,
                        true,
                      )}
                    </BaseText>
                    <Text
                      style={[
                        fonts.size_14,
                        fonts.bold,
                        gutters.paddingBottom_10,
                        { lineHeight: moderateScale(35) },
                      ]}>
                      {t('loan:EGP')}
                    </Text>
                  </View>
                </View>
                <ImageVariant
                  source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                  resizeMode={'contain'}
                  style={[
                    { width: moderateScale(100) },
                    isRTL ? { marginLeft: -20 } : { marginRight: -20 },
                    layout.absolute,
                    isRTL ? layout.left0 : layout.right0,
                    isRTL && { transform: [{ scaleX: -1 }] },
                  ]}
                />
              </View>

              <View style={[layout.colVCenter, gutters.rowGap_10]}>
                <View
                  style={[
                    layout.rowHCenter,
                    isRTL && layout.rowReverse,
                    layout.justifyStart,
                    gutters.padding_10,
                    borders.rounded_12,
                    gutters.columnGap_5,
                    {
                      backgroundColor: colors.darkOrange,
                      width: moderateScale(300),
                    },
                  ]}>
                  <InstallmentStatusIcon
                    size={20}
                    status={selectedLoanItem?.currentStatus}
                  />
                  <View style={[layout.rowHCenter, isRTL && layout.rowReverse]}>
                    <BaseText variant={TextVariant.M}>
                      {t('loan_details.installment_due')}{' '}
                    </BaseText>
                    <BaseText
                      variant={TextVariant.M}
                      style={[
                        fonts.bold,
                        {
                          color: isLoanActive
                            ? statusColor[selectedLoanItem?.currentStatus]
                            : colors.primary,
                        },
                      ]}>
                      {isLoanActive
                        ? getDueStatus(selectedLoanItem, t)
                        : t('fully_settled')}
                    </BaseText>
                  </View>
                </View>

                {isLoanActive &&
                  selectedLoanItem?.currentStatus !== InstallmentStatus.PAID &&
                  (isEarlySettlement ||
                    selectedLoanItem?.currentStatus !==
                      InstallmentStatus.UPCOMING) && (
                    <BaseButton
                      onPress={handlePayBtn(
                        selectedLoanItem?.loans[0]?.financeReqId,
                      )}
                      width={moderateScale(300)}
                      label={t(
                        isEarlySettlement
                          ? 'make_payment.early_settlement'
                          : 'make_payment.title',
                      )}
                      type={'darkPrimary'}
                      labelStyle={[{ color: '#C3D72D' }]}
                      withShadow
                      isLoading={isEarlySettlementDetailsLoading}
                    />
                  )}
              </View>
            </View>
          </View>
          <View>
            <View
              style={[
                isRTL ? layout.rowReverse : layout.row,
                gutters.columnGap_5,
                layout.justifyBetween,
                gutters.paddingHorizontal_20,
                gutters.paddingTop_20,
              ]}>
              <BaseText variant={TextVariant.H1} weight={TextWeight.Bold}>
                {t('loan_installments')}
              </BaseText>
            </View>
            <View>
              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  gutters.columnGap_12,
                  gutters.paddingHorizontal_20,
                  layout.itemsCenter,
                  gutters.marginTop_18,
                ]}>
                <BaseText
                  variant={TextVariant.M}
                  textAlign={'left'}
                  style={[fonts.gray500]}>
                  {t('upcoming')} (
                  {formatNumber(loanInstallments?.unpaidInstallments?.length)})
                </BaseText>
                <View style={[common.divider, { width: moderateScale(220) }]} />
              </View>
              {loanInstallments?.unpaidInstallments &&
                loanInstallments?.unpaidInstallments.map((item, index) => (
                  <InstallmentItem
                    key={`unpaid-installment-${index}`}
                    item={{
                      ...item,
                    }}
                    index={index}
                    isActive
                  />
                ))}
              <View style={[gutters.paddingVertical_10]} />
              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  gutters.columnGap_12,
                  gutters.paddingHorizontal_20,
                  layout.itemsCenter,
                ]}>
                <BaseText variant={TextVariant.M} textAlign={'left'}>
                  {t('paid')} (
                  {formatNumber(loanInstallments?.paidInstallments?.length)})
                </BaseText>
                <View style={[common.divider, { width: moderateScale(250) }]} />
              </View>

              {loanInstallments?.paidInstallments &&
                loanInstallments?.paidInstallments.map((item, index) => (
                  <InstallmentItem
                    key={`paid-installment-${index}`}
                    item={item}
                    index={index}
                    isActive={false}
                  />
                ))}
            </View>
          </View>
          <View
            style={[
              common.dividerLarge,
              gutters.marginTop_20,
              layout.fullWidth,
            ]}
          />
          <LoanAccordionDetails
            key={selectedLoanItem?.loans[0]?.financeReqId}
            financeRequestId={selectedLoanItem?.loans[0]?.financeReqId}
          />
          <Spacer height={moderateScale(80)} />
        </View>
      </ScrollView>
      {/* <ProcessPaymentLoader /> */}
    </SafeScreen>
  );
};

const styles = StyleSheet.create({
  boxShadow: {
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
});

export default LoanDetails;
