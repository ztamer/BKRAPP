import produce from 'immer';
import { UnknownAction } from 'redux-saga';
import { HIDE_LOADER, SHOW_LOADER } from './constant';
import { GlobalLoaderInitialState } from './types';

const initialState: GlobalLoaderInitialState = {
  showLoader: false,
};

export const LoaderReducer = produce(
  (
    state: GlobalLoaderInitialState = initialState,
    action: UnknownAction = { type: '' },
  ) => {
    switch (action.type) {
      case SHOW_LOADER:
        return {
          ...state,
          showLoader: true,
        };
      case HIDE_LOADER:
        return {
          ...state,
          showLoader: false,
          withBackdrop: false,
        };
      default:
        return state;
    }
  },
);
