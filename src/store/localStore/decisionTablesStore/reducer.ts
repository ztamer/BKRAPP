import produce from 'immer';
import { AnyAction } from 'redux';
import {
  GET_MIN_AGE,
  GET_MIN_AGE_SUCCESS,
  GET_MIN_AGE_ERROR,
} from './constant';
import { DecisionTablesState } from './types';

const initialState: DecisionTablesState = {
  minAge: null,
  loading: false,
};

export const decisionTablesReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_MIN_AGE:
        draft.loading = true;
        break;
      case GET_MIN_AGE_SUCCESS:
        draft.minAge = action.payload;
        draft.loading = false;
        break;
      case GET_MIN_AGE_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
