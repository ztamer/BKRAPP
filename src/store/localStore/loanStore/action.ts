import {
  CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS,
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  INITIATE_LOAN_PAYMENT,
  INITIATE_LOAN_PAYMENT_ERROR,
  INITIATE_LOAN_PAYMENT_SUCCESS,
  LOAN_REQUEST,
  MAKE_LOAN_PAYMENT_NEW_CARD,
  MAKE_LOAN_PAYMENT_NEW_CARD_ERROR,
  MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS,
  MAKE_LOAN_PAYMENT_SAVED_CARD,
  MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR,
  MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS,
} from './constant';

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

export const getLoanRequestObject = (error: any) => ({
  type: LOAN_REQUEST,
  payload: error,
});
