import globalApplicationContext from '@/store/globalApplicationContext';
import { NotificationServices } from '@/store/localStore/notificationStore/service';
import { useEffect, useRef } from 'react';
import { usePaginatedList } from './usePaginatedData';
import { NotificationResponse } from '@/types/schemas/notifications';
import * as AppInfoService from '@/services/appInfo';
import { useCurrentUser } from './useCurrentUser';
import { NotificationPayload } from '@/store/localStore/notificationStore/types';

export const useNotificationList = () => {
  const serviceRef = useRef(new NotificationServices(globalApplicationContext));

  const { isUserAuthenticated, user } = useCurrentUser();

  const paginatedList = usePaginatedList<NotificationResponse>({
    //@ts-ignore-next-line
    // eslint-disable-next-line consistent-return
    handleFetch: page => {
      try {
        AppInfoService.getDeviceUUIDAsString()
          .then(async deviceId => {
            const payload: NotificationPayload = {
              page,
              size: 10,
            };

            if (isUserAuthenticated) {
              payload.username = user?.userApp?.user?.phoneNumber;
            } else {
              payload.deviceId = deviceId;
            }
            const response = await serviceRef.current.fetchNotifications(
              payload,
            );

            return response as any;
          })
          .catch(error => {
            console.error('error handleDeviceInfo: ', error);
            return {};
          });
      } catch (err) {
        console.error(err);
        return {};
      }
    },
    autoInitFetch: false,
    mergeType: 'INFINITY',
  });

  useEffect(() => {
    paginatedList.fetchData(0);
  }, []);

  return {
    ...paginatedList,
  };
};
