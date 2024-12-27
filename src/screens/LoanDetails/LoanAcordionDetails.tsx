import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { formatCurrency, formatNumber } from '@/helpers/utils';
import { getLoanDetails } from '@/store/localStore/loanStore/action';
import {
  getCalculatorSelector,
  getLoanDetailsLoaderSelector,
  getLoanDetailsSelector,
} from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DetailsSection from './DetailsSection';
import { FactorType } from '@/store/localStore/loanStore/types';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const LoanDetailInfo = ({
  title,
  content,
}: {
  title: string;
  content: string | number | null | undefined;
}) => {
  const { layout } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <View
      style={[
        layout.rowHCenter,
        isRTL && layout.rowReverse,
        layout.justifyBetween,
        layout.fullWidth,
      ]}>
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
  const { isRTL } = useLanguageOrientation();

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
  const calculatorConfig = useSelector(getCalculatorSelector);

  const extractFactor = (
    factorName: string,
  ): { startValue: string; endValue: string } | string | undefined => {
    const factor = calculatorConfig?.factors?.find(
      factorItem => factorItem?.name === factorName,
    );

    if (!factor) {
      return undefined;
    }
    if (factor?.type === FactorType.IntervalFactor) {
      const { startValue, endValue } = factor;
      return { startValue, endValue };
    }
    if (factor?.type === FactorType.UniqueValueFactor) {
      return factor?.value;
    }
    return undefined;
  };

  const feesPercentage = extractFactor?.('FEES_PERCENTAGE') ?? 0;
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
          title={t('loan_details.admin_fee', {
            percentage: formatNumber(
              parseFloat(feesPercentage as string) * 100,
            ),
          })}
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
            // eslint-disable-next-line no-nested-ternary
            loanDetails?.interestRate
              ? isRTL
                ? `%${formatNumber(loanDetails.interestRate * 100)}`
                : `${formatNumber(loanDetails.interestRate * 100)}%`
              : 'N/A'
          }
        />
        <LoanDetailInfo
          title={t('loan_details.loan_duration')}
          content={loanDetails?.term ? formatNumber(loanDetails?.term) : 'N/A'}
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
