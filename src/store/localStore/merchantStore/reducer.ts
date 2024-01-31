import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_ERROR,
  GET_UNIVERSITIES_SUCCESS,
} from './constant';

const initialState = {
  universitiesList: null,
  loading: false,
  error: null,
};

export const merchantReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_UNIVERSITIES:
        draft.loading = true;
        break;
      case GET_UNIVERSITIES_SUCCESS:
        draft.loading = false;
        draft.universitiesList = action.payload;
        break;
      case GET_UNIVERSITIES_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
