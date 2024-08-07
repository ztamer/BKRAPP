import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_GOVERNORATE_LIST,
  GET_GOVERNORATE_LIST_SUCCESS,
  GET_GOVERNORATE_LIST_ERROR,
} from './constant';

const initialState = {
  gervornateList: null,
  loading: false,
  error: null,
};

export const lookupReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_GOVERNORATE_LIST:
        draft.loading = true;
        break;
      case GET_GOVERNORATE_LIST_SUCCESS:
        draft.gervornateList = action.payload;
        draft.loading = false;
        break;
      case GET_GOVERNORATE_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
