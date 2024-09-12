import { ILoanRequest } from '@/store/localStore/loanStore/types';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';

export const LoansRequests: ILoanRequest = {
  detailedFinanceRequests: [
    {
      totalOwing: 102.321,
      nextRepaymentAmount: 181.942,
      nextRepaymentDate: '2024-08-08',
      monthsRemaining: 6,
      totalPaid: 0,
      totalRequestedAmount: 102,
      dueDays: -8,
      currentStatus: InstallmentStatus.OVERDUE,
      loans: [
        {
          financeReqId: 5302,
          active: true,
          loanSchedule: [
            {
              repaymentDate: '2024-08-08',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.OVERDUE,
              dueDays: 5,
            },
            {
              repaymentDate: '2024-02-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 10,
            },
            {
              repaymentDate: '2024-10-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.PAID,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-11-11',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-12-12',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-12-12',
              totalRepayment: 15,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
          ],
        },
      ],
      earlySettlementEnabled: false,
      serviceFee: 100,
    },

    {
      totalOwing: 102.321,
      nextRepaymentAmount: 181.942,
      nextRepaymentDate: '2024-10-08',
      monthsRemaining: 3,
      totalPaid: 0,
      totalRequestedAmount: 102,
      dueDays: 10,
      currentStatus: InstallmentStatus.DUE,
      loans: [
        {
          financeReqId: 5311,
          active: true,
          loanSchedule: [
            {
              repaymentDate: '2024-10-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-11-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-10-08',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2025-02-08',
              totalRepayment: 15,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
          ],
        },
      ],
      earlySettlementEnabled: true,
      serviceFee: 300,
    },

    {
      totalOwing: 102.321,
      nextRepaymentAmount: 181.942,
      nextRepaymentDate: '2024-12-03',
      monthsRemaining: 1,
      totalPaid: 0,
      totalRequestedAmount: 102,
      dueDays: 10,
      currentStatus: InstallmentStatus.PAID,
      loans: [
        {
          financeReqId: 5311,
          active: true,
          loanSchedule: [
            {
              repaymentDate: '2024-11-05',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-11-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-10-08',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
            {
              repaymentDate: '2025-02-08',
              totalRepayment: 15,
              penaltyDue: 200,
              status: InstallmentStatus.UPCOMING,
              dueDays: 0,
            },
          ],
        },
      ],
      earlySettlementEnabled: false,
      serviceFee: 300,
    },

    {
      totalOwing: 102.321,
      nextRepaymentAmount: 181.942,
      nextRepaymentDate: '2024-12-03',
      monthsRemaining: 1,
      totalPaid: 0,
      totalRequestedAmount: 102,
      dueDays: 10,
      currentStatus: InstallmentStatus.PAID,
      loans: [
        {
          financeReqId: 5311,
          active: false,
          loanSchedule: [
            {
              repaymentDate: '2024-11-05',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-11-20',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2024-10-08',
              totalRepayment: 18,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
            {
              repaymentDate: '2025-02-08',
              totalRepayment: 15,
              penaltyDue: 200,
              status: InstallmentStatus.DUE,
              dueDays: 0,
            },
          ],
        },
      ],
      earlySettlementEnabled: false,
      serviceFee: 300,
    },
  ],
};

export const LoansMock = {
  LoansRequests,
};
