import produce from 'immer';
import { AnyAction } from 'redux';
import { HIDE_LOADER, SHOW_LOADER } from './constant';

const initialState = {
  showLoader: false,
};

export const LoaderReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (draft = initialState, action: AnyAction) => {
    let { showLoader } = draft;
    switch (action.type) {
      case SHOW_LOADER:
        showLoader = true;
        break;
      case HIDE_LOADER:
        showLoader = false;
        break;
      default:
        return draft;
    }
    return { ...draft, showLoader };
  },
);
