import {
  getEarlySettlementDetailsSelector,
  getLoanItemSelector,
} from '@/store/localStore/loanStore/selectors';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const useLoanInstallments = () => {
  const selectedLoanItem = useSelector(getLoanItemSelector);
  const selectedEarlySettlementDetails = useSelector(
    getEarlySettlementDetailsSelector,
  );

  const loanId = useMemo(
    () => selectedLoanItem?.loans[0]?.financeReqId,
    [selectedLoanItem?.loans?.length],
  );

  const loanFees = selectedLoanItem?.serviceFee;

  const isEarlySettlement = useMemo(
    () => selectedLoanItem?.loans[0]?.earlySettlementEnabled,
    [selectedLoanItem?.loans[0]?.earlySettlementEnabled],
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
  }, [selectedLoanItem?.loans?.[0]?.loanSchedule]);

  const loansToBePaid = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.filter(
        installment =>
          installment?.status === InstallmentStatus.DUE ||
          installment?.status === InstallmentStatus.OVERDUE ||
          (isEarlySettlement &&
            installment?.status === InstallmentStatus.UPCOMING),
      ),
    [loanInstallments?.unpaidInstallments],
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
    [loanInstallments?.unpaidInstallments],
  );

  const hasOverdueFees = useMemo(
    () =>
      loanInstallments?.unpaidInstallments?.some(
        installment => installment?.status === InstallmentStatus?.OVERDUE,
      ),
    [loanInstallments?.unpaidInstallments],
  );

  const totalAmountWithoutFees = useMemo(
    () =>
      loansToBePaid?.reduce(
        (partialSum, installment) =>
          partialSum +
          (installment.totalRepayment - installment.remainingPaymentAmount),
        0,
      ),
    [loansToBePaid],
  );

  const totalAmountIncludingFees = useMemo(() => {
    let total =
      (loanFees !== null && loanFees !== undefined ? loanFees : 0) +
      totalAmountWithoutFees;
    if (hasOverdueFees) {
      total += overdueFees;
    }
    return total;
  }, [overdueFees, totalAmountWithoutFees, loanFees]);

  return {
    loanId,
    loanInstallments,
    loanInstallmentsToBePaid: loansToBePaid,
    loanFees,
    isLoanActive: isActive,
    overdueFees: hasOverdueFees && !isEarlySettlement ? overdueFees : null,
    totalAmountIncludingFees,
    totalAmountWithoutFees,
    isEarlySettlement,
    selectedLoanItem,
    selectedEarlySettlementDetails,
  };
};

export default useLoanInstallments;
