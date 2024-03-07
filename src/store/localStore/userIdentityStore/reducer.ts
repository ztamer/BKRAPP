import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_TERMS_CONDITIONS,
  GET_TERMS_CONDITIONS_ERROR,
  GET_TERMS_CONDITIONS_SUCCESS,
  GET_TOKEN,
  GET_TOKEN_ERROR,
  GET_TOKEN_SUCCESS,
  PROCESS_STEP,
  SCAN,
  SCAN_ERROR,
  SCAN_SUCCESS,
} from './constant';

const initialState = {
  token: null,
  loading: false,
  error: null,
  userData: null,
  currentStep: null,
  termsAndConditions: null,
};

export const UserIdentityReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case PROCESS_STEP:
        draft.currentStep = action.payload;
        break;
      case GET_TOKEN:
        draft.loading = true;
        break;
      case GET_TOKEN_SUCCESS:
        draft.loading = false;
        draft.token = action.payload;
        break;
      case GET_TOKEN_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_TERMS_CONDITIONS:
        draft.loading = true;
        break;
      case GET_TERMS_CONDITIONS_SUCCESS:
        draft.loading = false;
        draft.termsAndConditions = action.payload;
        break;
      case GET_TERMS_CONDITIONS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case SCAN:
        draft.loading = true;
        break;
      case SCAN_SUCCESS:
        draft.loading = false;
        draft.userData = action.payload;
        break;
      case SCAN_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
