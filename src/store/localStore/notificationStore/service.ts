import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';
import { NotificationPayload } from './types';

/**
 * Effects core service business
 * @class NotificationServices
 */
export class NotificationServices {
  private apiService: ApiService;

  /**
   * EffectsServices constructor
   * @param applicationContext
   */
  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  fetchNotifications(payload: NotificationPayload) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().NOTIFICATIONS
            .GET_NOTIFICATION_HISTORY,
          undefined,
          {
            headers: {
              Timezone: getTimezone(),
            },
            queryParams: {
              ...payload,
            },
          },
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  updateAllNotification(payload: { deviceId?: string }) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().NOTIFICATIONS.UPDATE_ALL_READ,
          undefined,
          {
            headers: {
              Timezone: getTimezone(),
            },
            queryParams: {
              ...payload,
            },
          },
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  updateNotification(payload: { id: number; notificationStatus: string }) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().NOTIFICATIONS
            .UPDATE_NOTIF_STATUS,
          {
            ...payload,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
          },
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
}
