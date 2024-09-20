import { DetailedFinanceRequest } from '@/store/localStore/loanStore/types';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';

export const LoansRequests: DetailedFinanceRequest[] = [
  {
    totalOwing: 102,
    nextRepaymentAmount: 0,
    monthsRemaining: 0,
    totalPaid: 0,
    totalRequestedAmount: 102,
    dueDays: -22,
    currentStatus: InstallmentStatus.OVERDUE,
    earlySettlementEnabled: false,
    serviceFee: 0,
    nextRepaymentDate: '2024-08-21',
    loans: [
      {
        financeReqId: 5302,
        active: true,
        loanSchedule: [
          {
            repaymentDate: '2024-08-21',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.OVERDUE,
            dueDays: -22,
          },
          {
            repaymentDate: '2024-09-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.DUE,
            dueDays: 8,
          },
          {
            repaymentDate: '2024-10-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 38,
          },
          {
            repaymentDate: '2024-11-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 69,
          },
          {
            repaymentDate: '2024-12-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 99,
          },
          {
            repaymentDate: '2025-01-20',
            totalRepayment: 15,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 130,
          },
        ],
      },
    ],
  },
  {
    totalOwing: 102,
    nextRepaymentAmount: 0,
    monthsRemaining: 0,
    totalPaid: 0,
    totalRequestedAmount: 102,
    dueDays: -22,
    currentStatus: InstallmentStatus.OVERDUE,
    earlySettlementEnabled: false,
    serviceFee: 0,
    nextRepaymentDate: '2024-08-21',
    loans: [
      {
        financeReqId: 5352,
        active: true,
        loanSchedule: [
          {
            repaymentDate: '2024-08-21',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.OVERDUE,
            dueDays: -22,
          },
          {
            repaymentDate: '2024-09-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.DUE,
            dueDays: 8,
          },
          {
            repaymentDate: '2024-10-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 38,
          },
          {
            repaymentDate: '2024-11-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 69,
          },
          {
            repaymentDate: '2024-12-20',
            totalRepayment: 18,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 99,
          },
          {
            repaymentDate: '2025-01-20',
            totalRepayment: 15,
            penaltyDue: 0,
            status: InstallmentStatus.UPCOMING,
            dueDays: 130,
          },
        ],
      },
    ],
  },
];

export const LoansMock = {
  LoansRequests,
};
