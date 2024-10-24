import {
  CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS,
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  GET_CALCULATOR_CONFIG_ERROR,
  GET_CALCULATOR_CONFIG_REQUEST,
  GET_CALCULATOR_CONFIG_SUCCESS,
  GET_EARLY_SETTLEMENT_DETAILS,
  GET_EARLY_SETTLEMENT_DETAILS_FAILED,
  GET_EARLY_SETTLEMENT_DETAILS_RESET,
  GET_EARLY_SETTLEMENT_DETAILS_SUCCESS,
  GET_LOAN_DETAILS,
  GET_LOAN_DETAILS_FAILED,
  GET_LOAN_DETAILS_RESET,
  GET_LOAN_DETAILS_SUCCESS,
  GET_LOAN_ITEM,
  GET_LOAN_ITEM_RESET,
  GET_LOAN_SUPPORTING_DOCS,
  GET_LOAN_SUPPORTING_DOCS_FAILED,
  GET_LOAN_SUPPORTING_DOCS_SUCCESS,
  GET_LOANS_LIST,
  GET_LOANS_LIST_FAILED,
  GET_LOANS_LIST_RESET,
  GET_LOANS_LIST_SUCCESS,
  INITIATE_LOAN_PAYMENT,
  INITIATE_LOAN_PAYMENT_ERROR,
  INITIATE_LOAN_PAYMENT_RESET,
  INITIATE_LOAN_PAYMENT_SUCCESS,
  MAKE_LOAN_PAYMENT_NEW_CARD,
  MAKE_LOAN_PAYMENT_NEW_CARD_ERROR,
  MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS,
  RESET_LOAN_SUPPORTING_DOCS,
  RESET_MAKE_PAYMENT_STATE,
} from './constant';
import {
  DetailedFinanceRequest,
  IGetEarlySettlementDetails,
  IGetEarlySettlementDetailsResponse,
  IGetLoanDetailsRequest,
  IGetLoansPayload,
  IGetLoanSupportingDocsPayload,
  IGetLoanSupportingDocsResponse,
  ILoanDetails,
  IPaymentPayload,
  IPaymentResponse,
  IStartPaymentSession,
  IStartPaymentSessionResponse,
} from './types';

export const getCalculatorConfigAction = (name?: any, loading = true) => ({
  type: GET_CALCULATOR_CONFIG_REQUEST,
  payload: { name, loading },
});

export const successGetCalculatorConfigAction = (response?: any) => ({
  type: GET_CALCULATOR_CONFIG_SUCCESS,
  payload: response,
});

export const errorGetCalculatorConfigAction = (error: any) => ({
  type: GET_CALCULATOR_CONFIG_ERROR,
  payload: error,
});

export const getLoanRequestsListAction = (nId?: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST,
  payload: nId,
});
export const successGetActiveLoanRequestAction = (req?: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  payload: req,
});

export const errorGetActiveLoanRequestAction = (error: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST_ERROR,
  payload: error,
});

export const clearGetActiveLoanRequestAction = () => ({
  type: CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS,
});

export const initiatePaymentAction = (payload?: IStartPaymentSession) => ({
  type: INITIATE_LOAN_PAYMENT,
  payload,
});
export const successInitiatePaymentAction = (
  payload?: IStartPaymentSessionResponse,
) => ({
  type: INITIATE_LOAN_PAYMENT_SUCCESS,
  payload,
});

export const errorInitiatePaymentAction = (error: any) => ({
  type: INITIATE_LOAN_PAYMENT_ERROR,
  payload: error,
});

export const resetInitiatePaymentAction = () => ({
  type: INITIATE_LOAN_PAYMENT_RESET,
});

export const makeNewCardPaymentAction = (payload: IPaymentPayload) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD,
  payload,
});
export const successMakeNewCardPaymentAction = (
  payload?: IPaymentResponse,
) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS,
  payload,
});

export const errorMakeNewCardPaymentAction = (error: any) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD_ERROR,
  payload: error,
});

export const resetMakePaymentState = () => ({
  type: RESET_MAKE_PAYMENT_STATE,
});

//? Loans Screen | Installments | Loan Details

export const getLoansListAction = (payload: IGetLoansPayload) => ({
  type: GET_LOANS_LIST,
  payload,
});

export const getLoansListSuccessAction = (
  payload: DetailedFinanceRequest[],
) => ({
  type: GET_LOANS_LIST_SUCCESS,
  payload,
});

export const getLoansListFailed = (e: unknown) => ({
  type: GET_LOANS_LIST_FAILED,
  payload: e,
});

export const resetGetLoansState = () => ({
  type: GET_LOANS_LIST_RESET,
});

export const getLoanDetails = (payload: IGetLoanDetailsRequest) => ({
  type: GET_LOAN_DETAILS,
  payload,
});

export const getLoanDetailsSuccessAction = (payload: ILoanDetails) => ({
  type: GET_LOAN_DETAILS_SUCCESS,
  payload,
});

export const getLoanDetailsFailed = (e: unknown) => ({
  type: GET_LOAN_DETAILS_FAILED,
  payload: e,
});

export const resetGetLoanDetailsState = () => ({
  type: GET_LOAN_DETAILS_RESET,
});

export const getLoanItemAction = (payload: DetailedFinanceRequest) => ({
  type: GET_LOAN_ITEM,
  payload,
});

export const resetGetLoanItemState = () => ({
  type: GET_LOAN_ITEM_RESET,
});

export const getLoanSupportingDocs = (
  payload: IGetLoanSupportingDocsPayload,
) => ({
  type: GET_LOAN_SUPPORTING_DOCS,
  payload,
});

export const getLoanSupportingDocsSuccessAction = (
  payload: IGetLoanSupportingDocsResponse,
) => ({
  type: GET_LOAN_SUPPORTING_DOCS_SUCCESS,
  payload,
});

export const getLoanSupportingDocsFailedAction = (e: unknown) => ({
  type: GET_LOAN_SUPPORTING_DOCS_FAILED,
  payload: e,
});

export const resetGetLoanSupportingDocsState = () => ({
  type: RESET_LOAN_SUPPORTING_DOCS,
});

export const getEarlySettlementDetailsAction = (
  payload: IGetEarlySettlementDetails,
) => ({
  type: GET_EARLY_SETTLEMENT_DETAILS,
  payload,
});

export const getEarlySettlementDetailsSuccessAction = (
  payload: IGetEarlySettlementDetailsResponse,
) => ({
  type: GET_EARLY_SETTLEMENT_DETAILS_SUCCESS,
  payload,
});

export const getEarlySettlementDetailsFailureAction = (e: unknown) => ({
  type: GET_EARLY_SETTLEMENT_DETAILS_FAILED,
  payload: e,
});

export const resetGetEarlySettlementDetailsState = () => ({
  type: GET_EARLY_SETTLEMENT_DETAILS_RESET,
});
