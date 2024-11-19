import produce from 'immer';
import { AnyAction } from 'redux';

import {
  CLEAR_GET_NOTIFICATIONS,
  CLEAR_UPDATE_ALL_NOTIFICATIONS,
  CLEAR_UPDATE_NOTIFICATION,
  GET_NOTIFICATIONS,
  GET_NOTIFICATIONS_ERROR,
  GET_NOTIFICATIONS_SUCCESS,
  UPDATE_ALL_NOTIFICATIONS,
  UPDATE_NOTIFICATION,
  UPDATE_NOTIFICATION_ERROR,
  UPDATE_NOTIFICATION_SUCCESS,
  UPDATE_ALL_NOTIFICATIONS_ERROR,
  UPDATE_ALL_NOTIFICATIONS_SUCCESS,
} from './constant';

const initialState = {
  notifications: [],
  updateResponse: null,
  loading: false,
  error: null,
};

export const notificationReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_NOTIFICATIONS:
        draft.loading = true;
        break;
      case GET_NOTIFICATIONS_SUCCESS:
        draft.notifications = action.payload;
        draft.loading = false;
        break;
      case GET_NOTIFICATIONS_ERROR:
        draft.error = action.payload;
        draft.loading = false;
        break;
      case UPDATE_NOTIFICATION:
        draft.loading = true;
        break;
      case UPDATE_NOTIFICATION_SUCCESS:
        draft.updateResponse = action.payload;
        draft.loading = false;
        break;
      case UPDATE_NOTIFICATION_ERROR:
        draft.error = action.payload;
        draft.loading = false;
        break;
      case CLEAR_UPDATE_NOTIFICATION:
        draft.updateResponse = null;
        break;
      case UPDATE_ALL_NOTIFICATIONS:
        draft.loading = true;
        break;
      case UPDATE_ALL_NOTIFICATIONS_SUCCESS:
        draft.updateResponse = action.payload;
        draft.loading = false;
        break;
      case UPDATE_ALL_NOTIFICATIONS_ERROR:
        draft.error = action.payload;
        draft.loading = false;
        break;
      case CLEAR_UPDATE_ALL_NOTIFICATIONS:
        draft.updateResponse = null;
        break;
      case CLEAR_GET_NOTIFICATIONS:
        draft.notifications = [];
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
