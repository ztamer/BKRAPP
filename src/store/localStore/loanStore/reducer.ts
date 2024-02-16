import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_LOAN_REQUESTS_LIST,
  GET_LOAN_REQUESTS_LIST_ERROR,
  GET_LOAN_REQUESTS_LIST_SUCCESS,
  LOAN_REQUEST,
} from './constant';

const initialState = {
  loansList: null,
  loading: false,
  error: null,
  loanRequest: null,
};

export const loanReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_LOAN_REQUESTS_LIST:
        draft.loading = true;
        break;
      case GET_LOAN_REQUESTS_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_LOAN_REQUESTS_LIST_SUCCESS:
        draft.loading = false;
        draft.loansList = action.payload;
        break;
      case LOAN_REQUEST:
        draft.loading = false;
        draft.loanRequest = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
