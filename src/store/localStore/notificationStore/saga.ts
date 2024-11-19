import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { Response } from '@/types/schemas/merchant';
import { NotificationServices } from './service';
import { NotificationPayload } from './types';
import {
  getNotificationErrorAction,
  getNotificationSuccessAction,
  updateAllNotificationsErrorAction,
  updateAllNotificationsSuccessAction,
  updateSingleNotificationErrorAction,
  updateSingleNotificationSuccessAction,
} from './action';
import {
  GET_NOTIFICATIONS,
  UPDATE_ALL_NOTIFICATIONS,
  UPDATE_NOTIFICATION,
} from './constant';

function* fetchNotifications(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const notificationService = new NotificationServices(
      globalApplicationContext as IApplicationContext,
    );
    const notificationList: Response =
      yield notificationService.fetchNotifications(
        data.payload as NotificationPayload,
      );
    yield put(getNotificationSuccessAction(notificationList.content));
  } catch (e) {
    yield put(getNotificationErrorAction(e));
    LoggerService.error(e);
  }
}

function* updateAllNotifications(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const notificationService = new NotificationServices(
      globalApplicationContext as IApplicationContext,
    );
    const updateAllNotifRes: Response =
      yield notificationService.updateAllNotification({
        deviceId: data.payload.deviceId,
      });
    yield put(updateAllNotificationsSuccessAction(updateAllNotifRes));
  } catch (e) {
    yield put(updateAllNotificationsErrorAction(e));
    LoggerService.error(e);
  }
}
function* updateSingleNotification(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const notificationService = new NotificationServices(
      globalApplicationContext as IApplicationContext,
    );
    const updateSingleNotif: Response =
      yield notificationService.updateAllNotification({
        ...(data.payload as { deviceId?: string }),
      });
    yield put(updateSingleNotificationSuccessAction(updateSingleNotif));
  } catch (e) {
    yield put(updateSingleNotificationErrorAction(e));
    LoggerService.error(e);
  }
}

export function* NotificationSagas() {
  yield takeEvery(GET_NOTIFICATIONS, fetchNotifications);
  yield takeEvery(UPDATE_ALL_NOTIFICATIONS, updateAllNotifications);
  yield takeEvery(UPDATE_NOTIFICATION, updateSingleNotification);
}
