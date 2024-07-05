import produce from 'immer';
import { AnyAction } from 'redux';
import { SHOW_ALERT, HIDE_ALERT } from './constant';

const initialState = {
  showAlert: false,
  alert: null,
  onConfirm: null,
};

export const AlertReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case SHOW_ALERT:
        draft.alert = action.payload;
        draft.onConfirm = action.payload.action;
        draft.showAlert = true;
        break;
      case HIDE_ALERT:
        draft.alert = null;
        draft.onConfirm = null;
        draft.showAlert = false;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
