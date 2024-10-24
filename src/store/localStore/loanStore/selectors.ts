import { StepsProp } from '@/components/molecules/Stepper';
import { LOAN_KEY_IN_STORE } from './constant';
import { ILoanInitialState, LoanConfiguration } from './types';

export const getLoanRequestSelector = (state: any) => {
  return state[LOAN_KEY_IN_STORE]?.activeLoanRequest;
};
export const getPaymentInitiatorSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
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

export const getLoansListSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.loansList;
};

export const getLoansListLoaderSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isLoanListLoading;
};

export const getLoanDetailsSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.loanDetails;
};

export const getLoanDetailsLoaderSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isLoanDetailsLoading;
};

export const getEarlySettlementDetailsSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.earlySettlementDetails;
};

export const getEarlySettlementDetailsLoaderSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isEarlySettlementDetailsLoading;
};

export const getLoanItemSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.loanItem as ILoanInitialState['loanItem'] & {
    // Custom added props
    paidInstallments: number;
    totalInstallments: number;
    loansSteps: StepsProp;
  };
};

//? Payment selectors

export const getPaymentLoadingSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isPaymentLoading;
};

export const getPaymentResponsePayloadSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.paymentResponsePayload;
};

export const getPaymentFailureSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isPaymentFailed;
};

//? Loan Supporting Docs selectors
export const loanSupportingDocsSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.loanSupportingDocs;
};

export const isLoadingLoanSupportingDocsSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isLoadingLoanSupportingDocs;
};

export const isSuccessLoanSupportingDocsSelector = (state: {
  [LOAN_KEY_IN_STORE]: ILoanInitialState;
}) => {
  return state[LOAN_KEY_IN_STORE]?.isSuccessLoanSupportingDocs;
};
