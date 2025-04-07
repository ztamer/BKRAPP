import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Closure from '@/components/molecules/Closure';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { formatCurrency } from '@/helpers/utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import DetailsSection from '@/screens/LoanDetails/DetailsSection';
import { useTheme } from '@/theme';
import React, { PropsWithChildren, useRef, useState } from 'react';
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
  scrollable?: boolean;
}

const PaymentSummary = ({
  title,
  displayAmount = true,
  children,
  containerStyle,
  paymentAmount,
  scrollable = false,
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
    // hasOverdueFees,
    totalAmountWithoutFees,
  } = useLoanInstallments();
  const { t } = useTranslation(['loan', 'common']);
  const { layout, common, gutters, fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();

  const handleToggleAccordion = () => {
    if (summaryPaymentAccordionRef.current) {
      summaryPaymentAccordionRef.current.toggleAccordion(); // This calls the toggleAccordion method inside the Accordion
      setPaymentSummaryAccordionOpen(_prev => !_prev);
    }
  };

  const Wrapper = scrollable ? ScrollView : View;

  const totalAmountIncludingFees = (() => {
    const total =
      (loanFees !== null && loanFees !== undefined ? loanFees : 0) +
      (paymentAmount ? Number(paymentAmount) : totalAmountWithoutFees);
    // TODO : This might be added later
    // if (hasOverdueFees && overdueFees !== null) {
    //   total += overdueFees;
    // }
    return total;
  })();

  return (
    <Wrapper
      showsVerticalScrollIndicator={false}
      style={[gutters.rowGap_10, containerStyle]}>
      <TouchableOpacity onPress={handleToggleAccordion}>
        <DetailsSection
          title={title ?? t('make_payment.payment_summary')}
          isAccordionOpen={isPaymentSummaryAccordionOpen}
        />
      </TouchableOpacity>
      {!isEarlySettlement && loanInstallmentsToBePaid && (
        <Accordion ref={summaryPaymentAccordionRef} defaultOpen>
          {loanInstallmentsToBePaid?.map?.((item, index) => (
            <Closure
              key={index}
              label={t('make_payment.total_installments', {
                date: formatDateWithLocale(
                  item?.repaymentDate,
                  isRTL,
                  'DD MMM',
                ),
              })}
              value={formatCurrency(Number(item.remainingPaymentAmount))}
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
          {children}
        </Accordion>
      )}

      {isEarlySettlement && (
        <Accordion
          ref={summaryPaymentAccordionRef}
          defaultOpen
          style={[gutters.rowGap_5, layout.itemsStart]}>
          <Closure
            label={t('make_payment.fees.outstanding_principal')}
            value={formatCurrency(
              selectedEarlySettlementDetails?.principalAmount,
            )}
          />
          <Closure
            label={t('make_payment.fees.early_payment_fee')}
            value={formatCurrency(selectedEarlySettlementDetails?.feesAmount)}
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
          {children}
        </Accordion>
      )}
      {displayAmount && <View style={[common.divider, layout.fullWidth]} />}
      {displayAmount && (
        <View
          style={[
            layout.rowHCenter,
            isRTL && layout.rowReverse,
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
    </Wrapper>
  );
};

export default PaymentSummary;
