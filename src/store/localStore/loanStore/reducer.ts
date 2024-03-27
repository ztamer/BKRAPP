import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  LOAN_REQUEST,
} from './constant';

const initialState = {
  loansList: null,
  loading: false,
  error: null,
  activeLoanRequest: null,
};

export const loanReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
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
        draft.loansList = action.payload;
        break;
      case LOAN_REQUEST:
        draft.loading = false;
        draft.activeLoanRequest = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
