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
  INITIATE_LOAN_PAYMENT_SUCCESS,
  MAKE_LOAN_PAYMENT_NEW_CARD,
  MAKE_LOAN_PAYMENT_NEW_CARD_ERROR,
  MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS,
  MAKE_LOAN_PAYMENT_SAVED_CARD,
  MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR,
  MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS,
} from './constant';
import {
  DetailedFinanceRequest,
  IGetLoanDetailsRequest,
  ILoanDetails,
  ILoanRequest,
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

export const initiatePaymentAction = (req?: any) => ({
  type: INITIATE_LOAN_PAYMENT,
  payload: req,
});
export const successInitiatePaymentAction = (req?: any) => ({
  type: INITIATE_LOAN_PAYMENT_SUCCESS,
  payload: req,
});

export const errorInitiatePaymentAction = (error: any) => ({
  type: INITIATE_LOAN_PAYMENT_ERROR,
  payload: error,
});
export const makeNewCardPaymentAction = (req?: any) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD,
  payload: req,
});
export const successMakeNewCardPaymentAction = (req?: any) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS,
  payload: req,
});

export const errorMakeNewCardPaymentAction = (error: any) => ({
  type: MAKE_LOAN_PAYMENT_NEW_CARD_ERROR,
  payload: error,
});
export const makeOldCardPaymentAction = (req?: any) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD,
  payload: req,
});

export const successMakeOldCardPaymentAction = (req?: any) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS,
  payload: req,
});

export const errorMakeOldCardPaymentAction = (error: any) => ({
  type: MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR,
  payload: error,
});

//? Loans Screen | Installments | Loan Details

export const getLoansListAction = () => ({
  type: GET_LOANS_LIST,
});

export const getLoansListSuccessAction = (payload: ILoanRequest) => ({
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
