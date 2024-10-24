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
import { ILoanInitialState } from './types';

const initialState: ILoanInitialState = {
  loanItem: null,
  loading: false,
  isPaymentLoading: false,
  paymentResponsePayload: null,
  isPaymentFailed: false,
  activeLoanRequest: null,
  initiatePaymentObj: null,
  calculatorConfig: null,

  //? Loans list selectors
  isLoanListLoading: false,
  loansList: null,

  //? Loan Details selectors

  loanDetails: null,
  isLoanDetailsLoading: false,

  //? Early Settlement selectors
  earlySettlementDetails: null,
  isEarlySettlementDetailsLoading: false,

  //? Loan supporting docs
  loanSupportingDocs: [],
  isLoadingLoanSupportingDocs: false,
  isSuccessLoanSupportingDocs: undefined,

  error: null,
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
        draft.loading = action.payload.loading;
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
      case INITIATE_LOAN_PAYMENT_RESET:
        draft.loading = false;
        draft.initiatePaymentObj = null;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD:
        draft.isPaymentLoading = true;
        draft.isPaymentFailed = false;
        draft.paymentResponsePayload = null;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD_ERROR:
        draft.isPaymentLoading = false;
        draft.isPaymentFailed = true;
        draft.paymentResponsePayload = null;
        break;
      case MAKE_LOAN_PAYMENT_NEW_CARD_SUCCESS:
        draft.isPaymentLoading = false;
        draft.isPaymentFailed = false;
        draft.paymentResponsePayload = action?.payload;
        break;
      case RESET_MAKE_PAYMENT_STATE:
        draft.isPaymentLoading = false;
        draft.paymentResponsePayload = null;
        draft.isPaymentFailed = false;
        break;
      //? Loans Screen | Installments | Loan Details
      case GET_LOANS_LIST:
        draft.isLoanListLoading = true;
        draft.loansList = [];
        break;
      case GET_LOANS_LIST_SUCCESS:
        draft.isLoanListLoading = false;
        draft.loansList = action.payload;
        break;
      case GET_LOANS_LIST_FAILED:
        draft.isLoanListLoading = false;
        draft.error = action.payload;
        break;
      case GET_LOANS_LIST_RESET:
        draft.isLoanListLoading = false;
        draft.loansList = null;
        break;

      //? LOAN DETAILS
      case GET_LOAN_DETAILS:
        draft.isLoanDetailsLoading = true;
        draft.loanDetails = null;
        break;
      case GET_LOAN_DETAILS_SUCCESS:
        draft.isLoanDetailsLoading = false;
        draft.loanDetails = action.payload;
        break;
      case GET_LOAN_DETAILS_FAILED:
        draft.isLoanDetailsLoading = false;
        draft.loanDetails = null;
        draft.error = action.payload;
        break;
      case GET_LOAN_DETAILS_RESET:
        draft.isLoanDetailsLoading = false;
        draft.loanDetails = null;
        break;

      //? LOAN EARLY SETTLEMENT DETAILS

      case GET_EARLY_SETTLEMENT_DETAILS:
        draft.isEarlySettlementDetailsLoading = true;
        draft.earlySettlementDetails = null;
        break;
      case GET_EARLY_SETTLEMENT_DETAILS_SUCCESS:
        draft.isEarlySettlementDetailsLoading = false;
        draft.earlySettlementDetails = action.payload;
        break;
      case GET_EARLY_SETTLEMENT_DETAILS_FAILED:
        draft.isEarlySettlementDetailsLoading = false;
        draft.earlySettlementDetails = null;
        draft.error = action.payload;
        break;
      case GET_EARLY_SETTLEMENT_DETAILS_RESET:
        draft.earlySettlementDetails = null;
        break;

      // Loan supporting docs
      case GET_LOAN_SUPPORTING_DOCS:
        draft.isLoadingLoanSupportingDocs = true;
        draft.isSuccessLoanSupportingDocs = undefined;
        break;
      case GET_LOAN_SUPPORTING_DOCS_SUCCESS:
        draft.isLoadingLoanSupportingDocs = false;
        draft.isSuccessLoanSupportingDocs = true;
        draft.loanSupportingDocs = action.payload;
        break;
      case GET_LOAN_SUPPORTING_DOCS_FAILED:
        draft.isLoadingLoanSupportingDocs = false;
        draft.isSuccessLoanSupportingDocs = false;
        draft.error = action.payload;
        break;
      case RESET_LOAN_SUPPORTING_DOCS:
        draft.isLoadingLoanSupportingDocs =
          initialState.isLoadingLoanSupportingDocs;
        draft.isSuccessLoanSupportingDocs =
          initialState.isSuccessLoanSupportingDocs;
        draft.loanSupportingDocs = initialState.loanSupportingDocs;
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
