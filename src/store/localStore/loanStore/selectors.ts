import { StepsProp } from '@/components/molecules/Stepper';
import { LOAN_KEY_IN_STORE } from './constant';
import { DetailedFinanceRequest, LoanConfiguration } from './types';
import { LoansRequests } from '@/__mocks__/loans';

export const getLoanRequestSelector = (state: any) => {
  return state[LOAN_KEY_IN_STORE]?.activeLoanRequest;
};
export const getPaymentInitiatorSelector = (state: any) => {
  return state[LOAN_KEY_IN_STORE]?.initiatePaymentObj;
};
export const getLoaderSelector = (state: any) => {
  return state[LOAN_KEY_IN_STORE]?.loading;
};
export const getErrorSelector = (state: any) => {
  state[LOAN_KEY_IN_STORE]?.error;
};
export const getCalculatorSelector = (state: any): LoanConfiguration | null => {
  return state[LOAN_KEY_IN_STORE]?.calculatorConfig;
};

//? Loans Screen | Installments | Loan Details

export const getLoansListSelector = (state: any): typeof LoansRequests => {
  return state[LOAN_KEY_IN_STORE]?.loansList;
};

export const getLoanItemSelector = (
  state: any,
): DetailedFinanceRequest & {
  paidInstallments: number;
  totalInstallments: number;
  loansSteps: StepsProp;
} => {
  return state[LOAN_KEY_IN_STORE]?.loanItem;
};
