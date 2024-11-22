import globalApplicationContext from '@/store/globalApplicationContext';
import { NotificationServices } from '@/store/localStore/notificationStore/service';
import { useEffect, useRef } from 'react';
import { usePaginatedList } from './usePaginatedData';
import { NotificationResponse } from '@/types/schemas/notifications';
import { useCurrentUser } from './useCurrentUser';
import * as AppInfoService from '@/services/appInfo';

export const useNotificationList = () => {
  const serviceRef = useRef(new NotificationServices(globalApplicationContext));

  const { isUserAuthenticated } = useCurrentUser();

  const paginatedList = usePaginatedList<NotificationResponse>({
    handleFetch: async page => {
      try {
        const response = await serviceRef.current.fetchNotifications({
          deviceId: !isUserAuthenticated
            ? AppInfoService.getDeviceUUIDAsString()
            : undefined,
          page,
          size: 10,
        });

        return response as any;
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
