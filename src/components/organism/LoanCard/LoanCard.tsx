import React from 'react';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';

import AlertCard, { AlertCardProps } from '@/components/molecules/AlertCard';
import { useLoanAlertProps } from '@/hooks/useLoanAlertProps';

interface LoanCardProps extends Pick<AlertCardProps, 'customStyle'> {
  loan: Loan;
}

const LoanCard = ({ loan, ...props }: LoanCardProps) => {
  const alertProps = useLoanAlertProps(loan);

  return (
    alertProps?.status && (
      <AlertCard {...alertProps} customStyle={props?.customStyle} />
    )
  );
};

export default LoanCard;
