import produce from 'immer';
import { AnyAction } from 'redux';
import {
  CUSTOM_API_CALL,
  CUSTOM_API_CALL_FAILURE,
  CUSTOM_API_CALL_RESET,
  CUSTOM_API_CALL_SUCCESS,
} from './constants';
import { CustomState } from './types';

export const initialState: CustomState = {
  isLoading: false,
  getResult: null,
  error: null,
};

export const customReducer = produce(
  (draft = initialState, action: AnyAction = { type: '' }) => {
    switch (action.type) {
      case CUSTOM_API_CALL:
        return {
          ...draft,
          isLoading: true,
        };

      case CUSTOM_API_CALL_SUCCESS:
        return {
          ...draft,
          getResult: action.payload.list,
          isLoading: false,
        };

      case CUSTOM_API_CALL_FAILURE:
        return {
          ...draft,
          getResult: null,
          isLoading: false,
          error: null,
        };
      case CUSTOM_API_CALL_RESET:
        return {
          ...initialState,
        };
      default:
        return {
          ...draft,
        };
    }
  },
);
