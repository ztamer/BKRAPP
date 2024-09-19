import {
  CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS,
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  GET_CALCULATOR_CONFIG_ERROR,
  GET_CALCULATOR_CONFIG_REQUEST,
  GET_CALCULATOR_CONFIG_SUCCESS,
  GET_LOAN_DETAILS,
  GET_LOAN_DETAILS_FAILED,
  GET_LOAN_DETAILS_RESET,
  GET_LOAN_DETAILS_SUCCESS,
  GET_LOAN_ITEM,
  GET_LOAN_ITEM_RESET,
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
  MAKE_LOAN_PAYMENT_SAVED_CARD,
  MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR,
  MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS,
  RESET_MAKE_PAYMENT_STATE,
} from './constant';
import {
  DetailedFinanceRequest,
  IGetLoanDetailsRequest,
  IGetLoansPayload,
  ILoanDetails,
  IPaymentResponse,
  IPayWithSavedCardPayload,
  IStartPaymentSession,
  IStartPaymentSessionResponse,
} from './types';

export const getCalculatorConfigAction = (name?: any) => ({
  type: GET_CALCULATOR_CONFIG_REQUEST,
  payload: name,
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

export const makeNewCardPaymentAction = (req?: any) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD,
  payload: req,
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
export const payWithSavedCardAction = (payload: IPayWithSavedCardPayload) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD,
  payload,
});

export const successPayWithSavedCardAction = (payload: string) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS,
  payload,
});

export const errorPayWithSavedCardAction = (error: any) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR,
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
