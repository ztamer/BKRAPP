import produce from 'immer';
import { AnyAction } from 'redux';

import {
  ADD_FEEDBACK,
  ADD_FEEDBACK_SUCCESS,
  ADD_FEEDBACK_ERROR,
  REST_FEEDBACK,
} from './constant';

const initialState = {
  response: null,
  isSuccess: false,
  loading: false,
  error: null,
};

export const feedbackReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case ADD_FEEDBACK:
        draft.loading = true;
        break;
      case ADD_FEEDBACK_SUCCESS:
        draft.isSuccess = true;
        draft.loading = false;
        break;
      case ADD_FEEDBACK_ERROR:
        draft.loading = false;
        draft.isSuccess = false;
        draft.error = action.payload;
        break;
      case REST_FEEDBACK:
        draft.loading = false;
        draft.isSuccess = false;
        draft.error = null;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
