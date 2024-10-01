import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { formatCurrency } from '@/helpers/utils';
import { getLoanDetails } from '@/store/localStore/loanStore/action';
import {
  getLoanDetailsLoaderSelector,
  getLoanDetailsSelector,
} from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DetailsSection from './DetailsSection';

const LoanDetailInfo = ({
  title,
  content,
}: {
  title: string;
  content: string | number;
}) => {
  const { layout } = useTheme();
  return (
    <View style={[layout.rowHCenter, layout.justifyBetween, layout.fullWidth]}>
      <BaseText variant={TextVariant.M}>{title}</BaseText>
      <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
        {content}
      </BaseText>
    </View>
  );
};

const LoanAccordionDetails = ({
  financeRequestId,
}: {
  financeRequestId: number | undefined;
}) => {
  const { t } = useTranslation(['loan']);
  const { gutters } = useTheme();
  const dispatch = useDispatch();
  const loanDetails = useSelector(getLoanDetailsSelector);
  const isLoanDetailsLoading = useSelector(getLoanDetailsLoaderSelector);
  const loanDetailsAccordionRef = useRef<AccordionRef>(null);
  const [isLoanDetailsAccordionOpen, setLoanDetailsAccordionOpen] =
    useState(false);

  const handleToggleAccordion = () => {
    if (!loanDetailsAccordionRef.current) return;

    loanDetailsAccordionRef.current.toggleAccordion();
    setLoanDetailsAccordionOpen(prev => !prev);
    if (
      financeRequestId &&
      (!loanDetails || loanDetails?.financeReqId !== financeRequestId)
    ) {
      dispatch(getLoanDetails({ id: financeRequestId }));
    }
  };
  return (
    <View style={[gutters.paddingHorizontal_20, gutters.rowGap_10]}>
      <TouchableOpacity onPress={handleToggleAccordion}>
        <DetailsSection
          title={t('loan_details.title')}
          isAccordionOpen={isLoanDetailsAccordionOpen}
        />
      </TouchableOpacity>
      <Accordion
        ref={loanDetailsAccordionRef}
        style={[gutters.rowGap_5]}
        isLoading={isLoanDetailsLoading}>
        <LoanDetailInfo
          title={t('loan_details.requested_loan_amount')}
          content={formatCurrency(loanDetails?.principalApprovedAmount)}
        />
        <LoanDetailInfo
          title={t('loan_details.admin_fee', { percentage: 2.5 })}
          content={formatCurrency(loanDetails?.adminFeesAmount)}
        />
        <LoanDetailInfo
          title={t('loan_details.total_loan_amount')}
          content={formatCurrency(
            loanDetails
              ? loanDetails.principalApprovedAmount +
                  loanDetails.adminFeesAmount
              : null,
          )}
        />
        <LoanDetailInfo
          title={t('loan_details.interest_rate')}
          content={
            loanDetails?.interestRate
              ? `${loanDetails.interestRate * 100}%`
              : 'N/A'
          }
        />
        <LoanDetailInfo
          title={t('loan_details.loan_duration')}
          content={loanDetails?.term ?? 'N/A'}
        />
        <LoanDetailInfo
          title={t('loan_details.monthly_installment')}
          content={formatCurrency(loanDetails?.installmentAmount)}
        />
      </Accordion>
    </View>
  );
};

export default LoanAccordionDetails;
