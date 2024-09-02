import produce from 'immer';
import { AnyAction } from 'redux';

import {
  CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS,
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  GET_CALCULATOR_CONFIG_ERROR,
  GET_CALCULATOR_CONFIG_REQUEST,
  GET_CALCULATOR_CONFIG_SUCCESS,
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
  ILoanRequest,
  LoanConfiguration,
} from './types';

const initialState: {
  loansList: ILoanRequest | null;
  loanItem: DetailedFinanceRequest | null;
  loading: boolean;
  error: null | any;
  activeLoanRequest: null | any;
  initiatePaymentObj: null | any;
  calculatorConfig: LoanConfiguration | null;
} = {
  loansList: null,
  loanItem: null,
  loading: false,
  error: null,
  activeLoanRequest: null,
  initiatePaymentObj: null,
  calculatorConfig: null,
};

export const loanReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft as typeof initialState;
    switch (action.type) {
      case GET_ACTIVE_LOAN_REQUEST:
        draft.loading = true;
        break;
      case GET_ACTIVE_LOAN_REQUEST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_ACTIVE_LOAN_REQUEST_SUCCESS:
        draft.loading = false;
        draft.activeLoanRequest = action.payload;
        break;

      case GET_CALCULATOR_CONFIG_REQUEST:
        draft.loading = true;
        break;
      case GET_CALCULATOR_CONFIG_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_CALCULATOR_CONFIG_SUCCESS:
        draft.loading = false;
        draft.calculatorConfig = action.payload;
        break;

      case CLEAR_ACTIVE_LOAD_REQUEST_SUCCESS:
        draft.activeLoanRequest = null;
        break;
      case INITIATE_LOAN_PAYMENT:
        draft.loading = true;
        break;
      case INITIATE_LOAN_PAYMENT_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case INITIATE_LOAN_PAYMENT_SUCCESS:
        draft.loading = false;
        draft.initiatePaymentObj = action.payload;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD:
        draft.loading = true;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD_ERROR:
        draft.loading = false;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS:
        draft.loading = false;
        break;
      case MAKE_LOAN_PAYMENT_SAVED_CARD:
        draft.loading = true;
        break;
      case MAKE_LOAN_PAYMENT_SAVED_CARD_ERROR:
        draft.loading = false;
        break;
      case MAKE_LOAN_PAYMENT_SAVED_CARD_SUCCESS:
        draft.loading = false;
        break;
      //? Loans Screen | Installments | Loan Details
      case GET_LOANS_LIST:
        draft.loading = true;
        draft.loansList = null;
        break;
      case GET_LOANS_LIST_SUCCESS:
        draft.loading = false;
        draft.loansList = action.payload;
        break;
      case GET_LOANS_LIST_FAILED:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_LOANS_LIST_RESET:
        draft.loading = false;
        draft.loansList = null;
        break;

      case GET_LOAN_ITEM:
        draft.loanItem = action.payload;
        break;
      case GET_LOAN_ITEM_RESET:
        draft.loanItem = null;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
