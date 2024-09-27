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

  const isEarlySettlement = useMemo(
    () => selectedLoanItem?.earlySettlementEnabled,
    [selectedLoanItem?.earlySettlementEnabled],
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

  const loansToBePaid = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.filter(
        installment =>
          installment?.status === InstallmentStatus.DUE ||
          installment?.status === InstallmentStatus.OVERDUE ||
          (isEarlySettlement &&
            installment?.status === InstallmentStatus.UPCOMING),
      ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const overdueFees = useMemo(
    () =>
      loanInstallments?.unpaidInstallments
        ?.filter(
          installment => installment?.status === InstallmentStatus?.OVERDUE,
        )
        ?.reduce(
          (partialSum, installment) =>
            partialSum + (installment.penaltyDue ?? 0),
          0,
        ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const hasOverdueFees = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.some(
        installment => installment?.status === InstallmentStatus?.OVERDUE,
      ),
    [loanInstallments?.unpaidInstallments?.length],
  );

  const totalAmount = useMemo(
    () =>
      loansToBePaid?.reduce(
        (partialSum, installment) => partialSum + installment.totalRepayment,
        0,
      ),
    [loansToBePaid?.length],
  );

  const totalAmountIncludingFees = useMemo(() => {
    let total =
      (selectedLoanItem?.serviceFee !== null &&
      selectedLoanItem?.serviceFee !== undefined
        ? selectedLoanItem.serviceFee
        : 0) + totalAmount;
    if (hasOverdueFees) {
      total += overdueFees;
    }
    return total;
  }, [overdueFees, totalAmount, selectedLoanItem?.serviceFee]);

  return {
    loanId,
    loanInstallments,
    loanInstallmentsToBePaid: loansToBePaid,
    isLoanActive: isActive,
    overdueFees: hasOverdueFees ? overdueFees : null,
    totalAmount: totalAmountIncludingFees,
  };
};

export default useLoanInstallments;
