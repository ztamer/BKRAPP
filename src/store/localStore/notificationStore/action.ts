import {} from '@/types/schemas/merchant';
import {
  CLEAR_GET_NOTIFICATIONS,
  GET_NOTIFICATIONS,
  GET_NOTIFICATIONS_ERROR,
  GET_NOTIFICATIONS_SUCCESS,
  UPDATE_ALL_NOTIFICATIONS,
  UPDATE_ALL_NOTIFICATIONS_ERROR,
  UPDATE_ALL_NOTIFICATIONS_SUCCESS,
  UPDATE_NOTIFICATION,
  UPDATE_NOTIFICATION_ERROR,
  UPDATE_NOTIFICATION_SUCCESS,
} from './constant';

export const getNotificationAction = (req?: any) => ({
  type: GET_NOTIFICATIONS,
  payload: req,
});

export const getNotificationSuccessAction = (res: any) => ({
  type: GET_NOTIFICATIONS_SUCCESS,
  payload: res,
});

export const getNotificationErrorAction = (err: any) => ({
  type: GET_NOTIFICATIONS_ERROR,
  payload: err,
});

export const clearNotificationsAction = () => ({
  type: CLEAR_GET_NOTIFICATIONS,
});

export const updateSingleNotificationAction = (req?: any) => ({
  type: UPDATE_NOTIFICATION,
  payload: req,
});
export const updateSingleNotificationSuccessAction = (req?: any) => ({
  type: UPDATE_NOTIFICATION_SUCCESS,
  payload: req,
});

export const updateSingleNotificationErrorAction = (req?: any) => ({
  type: UPDATE_NOTIFICATION_ERROR,
  payload: req,
});

export const updateAllNotificationsAction = () => ({
  type: UPDATE_ALL_NOTIFICATIONS,
});

export const updateAllNotificationsSuccessAction = (req?: any) => ({
  type: UPDATE_ALL_NOTIFICATIONS_SUCCESS,
  payload: req,
});

export const updateAllNotificationsErrorAction = (req?: any) => ({
  type: UPDATE_ALL_NOTIFICATIONS_ERROR,
  payload: req,
});
