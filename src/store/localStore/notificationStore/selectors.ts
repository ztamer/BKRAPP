import { NOTIFICATION_KEY_IN_STORE } from './constant';
import { NotificationResponse } from '@/types/schemas/notifications';

export const getNotificationList = (state: any) => {
  return state[NOTIFICATION_KEY_IN_STORE]
    ?.notifications as NotificationResponse[];
};

export const getUpdateResponse = (state: any) => {
  return state[NOTIFICATION_KEY_IN_STORE]?.updateResponse;
};

export const getNotifLoading = (state: any) => {
  return state[NOTIFICATION_KEY_IN_STORE]?.loading;
};
