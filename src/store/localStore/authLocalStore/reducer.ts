import produce from 'immer';
import { AnyAction } from 'redux';

import {
  CLEAR_RESET_PASSWORD,
  CLEAR_RESUME_PASSWORD_RESET,
  RESET_PASSWORD_ERROR,
  RESET_PASSWORD_REQUEST,
  RESET_PASSWORD_SUCCESS,
  RESUME_PASSWORD_RESET_ERROR,
  RESUME_PASSWORD_RESET_REQUEST,
  RESUME_PASSWORD_RESET_SUCCESS,
} from './constant';

const initialState = {
  error: null,
  loading: false,
  resetPasswordResponse: null,
  resumeResetPasswordResponse: null,
};

export const authLocalReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case RESET_PASSWORD_REQUEST:
        draft.loading = true;
        break;

      case RESET_PASSWORD_SUCCESS:
        draft.loading = false;
        draft.resetPasswordResponse = action.payload;
        break;

      case RESET_PASSWORD_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case RESUME_PASSWORD_RESET_REQUEST:
        draft.loading = true;
        break;

      case RESUME_PASSWORD_RESET_SUCCESS:
        draft.loading = false;
        draft.resumeResetPasswordResponse = action.payload;
        break;

      case RESUME_PASSWORD_RESET_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case CLEAR_RESET_PASSWORD:
        draft.loading = false;
        draft.error = null;
        draft.resetPasswordResponse = null;
        break;

      case CLEAR_RESUME_PASSWORD_RESET:
        draft.loading = true;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
