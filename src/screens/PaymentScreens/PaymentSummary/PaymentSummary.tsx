import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { formatCurrency } from '@/helpers/utils';
import DetailsSection from '@/screens/LoanDetails/DetailsSection';
import { LoanSchedule2 } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import moment from 'moment-timezone';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';

interface PaymentSummaryProps {
  totalAmount: number;
  installmentsToBePaid: LoanSchedule2[];
}

const PaymentSummary = ({
  installmentsToBePaid,
  totalAmount,
}: PaymentSummaryProps) => {
  const summaryPaymentAccordionRef = useRef<AccordionRef>(null);
  const [isPaymentSummaryAccordionOpen, setPaymentSummaryAccordionOpen] =
    useState(true);
  const { t } = useTranslation(['loan', 'common']);
  const { layout, common, gutters, fonts } = useTheme();

  const handleToggleAccordion = () => {
    if (summaryPaymentAccordionRef.current) {
      summaryPaymentAccordionRef.current.toggleAccordion(); // This calls the toggleAccordion method inside the Accordion
      setPaymentSummaryAccordionOpen(_prev => !_prev);
    }
  };

  return (
    <View style={[gutters.rowGap_10]}>
      <TouchableOpacity onPress={handleToggleAccordion}>
        <DetailsSection
          title={t('make_payment.payment_summary')}
          isAccordionOpen={isPaymentSummaryAccordionOpen}
        />
      </TouchableOpacity>
      <Accordion
        ref={summaryPaymentAccordionRef}
        defaultOpen
        style={[gutters.rowGap_5, layout.itemsStart]}>
        {installmentsToBePaid?.map((installment, index) => (
          <View
            key={index}
            style={[
              layout.rowHCenter,
              layout.fullWidth,
              layout.justifyBetween,
            ]}>
            <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
              {t('make_payment.total_installments', {
                date: moment(installment?.repaymentDate).format('DD MMM'),
              })}
            </BaseText>
            <BaseText weight={TextWeight.Bold} variant={TextVariant.H3}>
              {formatCurrency(installment?.loanRepayment)}
            </BaseText>
          </View>
        ))}

        <View style={[common.divider, layout.fullWidth]} />
        <View
          style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
          <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
            {t('make_payment.total_amount')}
          </BaseText>
          <BaseText weight={TextWeight.Bold} variant={TextVariant.H2}>
            {formatCurrency(totalAmount)}
          </BaseText>
        </View>
      </Accordion>
    </View>
  );
};

export default PaymentSummary;
