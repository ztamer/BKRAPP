import {
  getEarlySettlementDetailsSelector,
  getLoanItemSelector,
} from '@/store/localStore/loanStore/selectors';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { useSelector } from 'react-redux';

const useLoanInstallments = () => {
  const selectedLoanItem = useSelector(getLoanItemSelector);
  const selectedEarlySettlementDetails = useSelector(
    getEarlySettlementDetailsSelector,
  );

  const loanId = selectedLoanItem?.loans[0]?.financeReqId;

  const loanFees = selectedLoanItem?.serviceFee;

  const isEarlySettlement = selectedLoanItem?.loans[0]?.earlySettlementEnabled;

  const isActive = selectedLoanItem?.loans[0]?.active;

  const loanInstallments = (() => {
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
  })();

  const loansToBePaid = loanInstallments?.unpaidInstallments?.filter(
    installment =>
      installment?.status === InstallmentStatus.DUE ||
      installment?.status === InstallmentStatus.OVERDUE ||
      (isEarlySettlement && installment?.status === InstallmentStatus.UPCOMING),
  );

  const overdueFees = loanInstallments?.unpaidInstallments
    ?.filter(installment => installment?.status === InstallmentStatus?.OVERDUE)
    ?.reduce(
      (partialSum, installment) => partialSum + (installment.penaltyDue ?? 0),
      0,
    );

  const hasOverdueFees = loanInstallments?.unpaidInstallments?.some(
    installment => installment?.status === InstallmentStatus?.OVERDUE,
  );

  const totalAmountWithoutFees = loansToBePaid?.reduce(
    (partialSum, installment) =>
      Math.floor(partialSum) + Math.floor(installment.remainingPaymentAmount),
    0,
  );

  return {
    loanId,
    loanInstallments,
    loanInstallmentsToBePaid: loansToBePaid,
    loanFees,
    isLoanActive: isActive,
    overdueFees: hasOverdueFees && !isEarlySettlement ? overdueFees : null,
    totalAmountWithoutFees,
    isEarlySettlement,
    selectedLoanItem,
    selectedEarlySettlementDetails,
    hasOverdueFees,
  };
};

export default useLoanInstallments;
