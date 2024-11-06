import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Closure from '@/components/molecules/Closure';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { Dim } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import DetailsSection from '@/screens/LoanDetails/DetailsSection';
import { useTheme } from '@/theme';
import moment from 'moment-timezone';
import React, { PropsWithChildren, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ScrollView,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

interface PaymentSummaryProps {
  title?: string;
  displayAmount?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  paymentAmount?: string;
}

const PaymentSummary = ({
  title,
  displayAmount = true,
  children,
  containerStyle,
  paymentAmount,
}: PropsWithChildren<PaymentSummaryProps>) => {
  const summaryPaymentAccordionRef = useRef<AccordionRef>(null);
  const [isPaymentSummaryAccordionOpen, setPaymentSummaryAccordionOpen] =
    useState(true);
  const {
    loanInstallmentsToBePaid,
    overdueFees,
    selectedLoanItem,
    isEarlySettlement,
    selectedEarlySettlementDetails,
    loanFees,
    hasOverdueFees,
    totalAmountWithoutFees,
  } = useLoanInstallments();
  const { t } = useTranslation(['loan', 'common']);
  const { layout, common, gutters, fonts } = useTheme();

  const handleToggleAccordion = () => {
    if (summaryPaymentAccordionRef.current) {
      summaryPaymentAccordionRef.current.toggleAccordion(); // This calls the toggleAccordion method inside the Accordion
      setPaymentSummaryAccordionOpen(_prev => !_prev);
    }
  };

  const totalAmountIncludingFees = useMemo(() => {
    let total =
      (loanFees !== null && loanFees !== undefined ? loanFees : 0) +
      (paymentAmount ? Number(paymentAmount) : totalAmountWithoutFees);
    if (hasOverdueFees && overdueFees !== null) {
      total += overdueFees;
    }
    return total;
  }, [overdueFees, paymentAmount, loanFees, totalAmountWithoutFees]);

  return (
    <View style={[gutters.rowGap_10, containerStyle]}>
      <TouchableOpacity onPress={handleToggleAccordion}>
        <DetailsSection
          title={title ?? t('make_payment.payment_summary')}
          isAccordionOpen={isPaymentSummaryAccordionOpen}
        />
      </TouchableOpacity>
      <Accordion
        ref={summaryPaymentAccordionRef}
        defaultOpen
        style={[gutters.rowGap_5, layout.itemsStart]}>
        <ScrollView
          style={[Dim.setMaxHeight(120)]}
          contentContainerStyle={[gutters.rowGap_5, layout.fullWidth]}
          showsVerticalScrollIndicator={false}
          fadingEdgeLength={300}
          scrollEventThrottle={400}>
          {isEarlySettlement ? (
            <>
              <Closure
                label={t('make_payment.fees.outstanding_principal')}
                value={formatCurrency(
                  selectedEarlySettlementDetails?.principalAmount,
                )}
              />
              <Closure
                label={t('make_payment.fees.early_payment_fee')}
                value={formatCurrency(
                  selectedEarlySettlementDetails?.feesAmount,
                )}
              />
              <Closure
                label={t('make_payment.fees.outstanding_interest')}
                value={formatCurrency(
                  selectedEarlySettlementDetails?.interestAmount,
                )}
              />
              <Closure
                label={t('make_payment.fees.service_fee')}
                value={formatCurrency(selectedLoanItem?.serviceFee)}
              />
            </>
          ) : (
            <>
              {loanInstallmentsToBePaid?.map((installment, index) => (
                <Closure
                  key={index}
                  label={t('make_payment.total_installments', {
                    date: moment(installment?.repaymentDate).format('DD MMM'),
                  })}
                  value={formatCurrency(
                    Number(installment.remainingPaymentAmount),
                  )}
                />
              ))}
              <Closure
                label={t('make_payment.payment_amount')}
                value={formatCurrency(Number(paymentAmount ?? '0'))}
              />
              <Closure
                label={t('make_payment.fees.service_fee')}
                value={formatCurrency(selectedLoanItem?.serviceFee)}
              />
              {overdueFees !== null && (
                <Closure
                  label={t('make_payment.fees.penalty_fee')}
                  value={formatCurrency(overdueFees)}
                />
              )}
            </>
          )}

          {children}
        </ScrollView>
        {displayAmount && <View style={[common.divider, layout.fullWidth]} />}
        {displayAmount && (
          <View
            style={[
              layout.rowHCenter,
              layout.fullWidth,
              layout.justifyBetween,
            ]}>
            <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
              {t('make_payment.total_amount')}
            </BaseText>
            <BaseText weight={TextWeight.Bold} variant={TextVariant.H2}>
              {formatCurrency(
                isEarlySettlement
                  ? (selectedEarlySettlementDetails?.totalAmount ?? 0) +
                      (loanFees ?? 0)
                  : totalAmountIncludingFees,
              )}
            </BaseText>
          </View>
        )}
      </Accordion>
    </View>
  );
};

export default PaymentSummary;
