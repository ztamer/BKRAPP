import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { InstallmentStatusIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import Stepper from '@/components/molecules/Stepper';
import { InstallmentItem } from '@/components/organism';
import { SafeScreen } from '@/components/template';
import { CURRENCY } from '@/enums/Currencies';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { getLoanItemSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import moment from 'moment-timezone';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import LoanAccordionDetails from './LoanAcordionDetails';

const LoanDetails = ({
  navigation,
}: UserLoansScreenProps<Pages.LOAN_DETAILS>) => {
  const { layout, fonts, borders, colors, gutters, common, backgrounds } =
    useTheme();
  const selectedLoanItem = useSelector(getLoanItemSelector);
  const { loanInstallments, isLoanActive } = useLoanInstallments();
  const { t } = useTranslation(['loan']);

  const statusColor = {
    DUE: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primary,
    FULLY_PAID: colors.primary,
    UPCOMING: colors.grayLight,
  };

  const getDueStatus = () => {
    switch (selectedLoanItem?.currentStatus) {
      case InstallmentStatus.OVERDUE:
        return `${t('overdue')} ${Math.abs(
          selectedLoanItem?.dueDays ?? 0,
        )} ago`;
      case InstallmentStatus.DUE:
        return `${t('due')} ${t('in')} ${Math.abs(
          selectedLoanItem?.dueDays ?? 0,
        )}d`;
      case InstallmentStatus.UPCOMING:
        return t('upcoming');
      case InstallmentStatus.PAID:
        return t('paid');
      default:
        return 'N/A'; // Handle unexpected status values
    }
  };

  if (!selectedLoanItem) return <View />;

  const handlePayBtn =
    (loanId: number | undefined, earlySettlement = false) =>
    () => {
      if (!loanId) return;
      if (!selectedLoanItem) return;
      navigation.navigate(Pages.MAKE_PAYMENT, {
        isEarlySettlement: earlySettlement,
      });
    };

  return (
    <SafeScreen
      title={`Loan #${selectedLoanItem?.loans[0]?.financeReqId}`}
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
              layout.selfCenter,
              layout.justifyBetween,
              gutters.padding_15,
              gutters.negative_marginTop_80,
              layout.crop,
            ]}>
            <View style={[layout.shrink, gutters.rowGap_20]}>
              <View style={[gutters.rowGap_10]}>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    layout.justifyBetween,
                  ]}>
                  <View>
                    <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                      {formatCurrency(selectedLoanItem?.totalRequestedAmount)}
                    </BaseText>
                    <BaseText variant={TextVariant.M} color={'gray500'}>
                      {t('loan_details.total_amount')}
                    </BaseText>
                  </View>

                  <View>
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
                  <Text
                    style={[
                      gutters.paddingTop_5,
                      fonts.textLeft,
                      fonts.gray500,
                    ]}>
                    <Text style={[fonts.bold, fonts.dark]}>
                      {selectedLoanItem?.paidInstallments} of{' '}
                      {selectedLoanItem?.totalInstallments}
                    </Text>{' '}
                    {t('loan_details.installments_paid')} (
                    {formatCurrency(selectedLoanItem?.totalPaid, true)} EGP/mo.)
                  </Text>
                </View>
              </View>
              <View style={[layout.row, layout.justifyBetween]}>
                <View>
                  <BaseText variant={TextVariant.M} textAlign={'left'}>
                    {t('loan_details.due_amount')} (
                    {moment(selectedLoanItem?.nextRepaymentDate).format(
                      'DD MMM',
                    )}
                    )
                  </BaseText>
                  <View style={[layout.rowHCenter, gutters.columnGap_5]}>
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
                        layout.selfEnd,
                        { lineHeight: moderateScale(35) },
                      ]}>
                      {CURRENCY.EGP}
                    </Text>
                  </View>
                </View>
                <ImageVariant
                  source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                  resizeMode={'contain'}
                  style={[
                    { width: moderateScale(100), marginRight: -20 },
                    layout.absolute,
                    layout.right0,
                  ]}
                />
              </View>
              <View style={[layout.colVCenter, gutters.rowGap_10]}>
                <View
                  style={[
                    layout.rowHCenter,
                    layout.justifyStart,
                    gutters.padding_10,
                    borders.rounded_12,
                    gutters.columnGap_5,
                    {
                      backgroundColor: colors.darkOrange,
                      width: moderateScale(280),
                    },
                  ]}>
                  <InstallmentStatusIcon
                    size={20}
                    status={selectedLoanItem?.currentStatus}
                  />
                  <View style={[layout.rowHCenter]}>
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
                      {isLoanActive ? getDueStatus() : 'Fully Settled'}
                    </BaseText>
                  </View>
                </View>
                {isLoanActive &&
                  selectedLoanItem?.currentStatus !== InstallmentStatus.PAID &&
                  selectedLoanItem?.currentStatus !==
                    InstallmentStatus.UPCOMING && (
                    <BaseButton
                      onPress={handlePayBtn(
                        selectedLoanItem?.loans[0]?.financeReqId,
                        selectedLoanItem?.earlySettlementEnabled,
                      )}
                      width={moderateScale(270)}
                      label={t(
                        selectedLoanItem?.earlySettlementEnabled
                          ? 'make_payment.early_settlement'
                          : 'make_payment.title',
                      )}
                      type={'darkPrimary'}
                      labelStyle={[{ color: '#C3D72D' }]}
                      withShadow
                    />
                  )}
                {/* <View
                style={[
                  layout.row,
                  layout.fullWidth,
                  gutters.paddingVertical_16,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M}>
                  {t('setup_automatic_payment')}
                </BaseText>
                <ToggleSwitch
                  isOn={openPayment}
                  // onColor={colors.light}
                  // offColor={'#DEEBED'}
                  trackOffStyle={[
                    backgrounds.light,
                    borders.primaryLight500,
                    borders.rounded_50,
                    {
                      borderWidth: 1,
                    },
                  ]}
                  trackOnStyle={[
                    backgrounds.primaryLight500,
                    borders.primaryLight500,
                    borders.rounded_50,
                    {
                      borderWidth: 1,
                    },
                  ]}
                  circleColor={openPayment ? '#f4f3f4' : '#006A73'}
                  onToggle={isOn => {
                    setOpenPayment(isOn);
                  }}
                />
              </View> */}
              </View>
            </View>
          </View>
          <View>
            <View
              style={[
                layout.row,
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
                  layout.row,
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
                  {loanInstallments?.unpaidInstallments?.length})
                </BaseText>
                <View style={[common.divider, { width: moderateScale(220) }]} />
              </View>
              {loanInstallments?.unpaidInstallments &&
                loanInstallments?.unpaidInstallments.map((item, index) => (
                  <InstallmentItem
                    key={`unpaid-installment-${index}`}
                    item={{
                      ...item,
                      dueDays: selectedLoanItem?.dueDays,
                    }}
                    index={index}
                    isActive
                  />
                ))}
              <View style={[gutters.paddingVertical_10]} />
              <View
                style={[
                  layout.row,
                  gutters.columnGap_12,
                  gutters.paddingHorizontal_20,
                  layout.itemsCenter,
                ]}>
                <BaseText variant={TextVariant.M} textAlign={'left'}>
                  {t('paid')} ({loanInstallments?.paidInstallments?.length})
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
