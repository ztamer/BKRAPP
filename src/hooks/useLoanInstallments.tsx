import { getLoanItemSelector } from '@/store/localStore/loanStore/selectors';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const useLoanInstallments = () => {
  const selectedLoanItem = useSelector(getLoanItemSelector);

  const loanId = useMemo(
    () => selectedLoanItem?.loans[0]?.financeReqId,
    [selectedLoanItem?.loans?.length],
  );

  const isActive = useMemo(
    () => selectedLoanItem?.loans[0]?.active,
    [selectedLoanItem?.loans[0]?.active],
  );

  const loanInstallments = useMemo(() => {
    const unpaid = selectedLoanItem?.loans?.[0]?.loanSchedule.filter(
      installment => installment.status !== InstallmentStatus?.PAID,
    );

    const paid = selectedLoanItem?.loans?.[0]?.loanSchedule.filter(
      installment => installment.status === InstallmentStatus?.PAID,
    );
    return {
      unpaidInstallments: unpaid,
      paidInstallments: paid,
    };
  }, [selectedLoanItem?.loans?.[0]?.loanSchedule?.length]);

  const overdueFees = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.reduce(
        (partialSum, installment) => partialSum + (installment.penaltyDue ?? 0),
        0,
      ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const hasOverdueFees = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.find(
        installment => installment?.status === InstallmentStatus?.OVERDUE,
      ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const totalAmount = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.reduce(
        (partialSum, installment) => partialSum + installment.loanRepayment,
        0,
      ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const totalAmountIncludingFees = useMemo(() => {
    let total = selectedLoanItem.serviceFee + totalAmount;
    if (hasOverdueFees) {
      total += overdueFees;
    }
    return total;
  }, [overdueFees, totalAmount, selectedLoanItem?.serviceFee]);

  return {
    loanId,
    loanInstallments,
    loanInstallmentsToBePaid: loanInstallments?.unpaidInstallments,
    isLoanActive: isActive,
    overdueFees: hasOverdueFees ? overdueFees : null,
    totalAmount: totalAmountIncludingFees,
  };
};

export default useLoanInstallments;
