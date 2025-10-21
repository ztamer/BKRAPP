import React from 'react';
import {
  CommonActions,
  NavigationContainerRef,
} from '@react-navigation/native';
import { AuthModule } from '@/store/localStore';
import { Linking } from 'react-native';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import globalState from '@/store';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import globalApplicationContext from '@/store/globalApplicationContext';
import { Pages } from '@/enums/Pages';
import { processAdjustDeeplink } from '@/services/adjustService';

const dispatch = globalState.getDispatch();

/**
 * handle deeplinks login error & success
 * @param callback to be called by navigation when provided as linking
 * @returns undefined or throws
 */
export const defaultDeeplinkHandle = (callback: (url: string) => void) =>
  Linking.addEventListener('url', ({ url }) => {
    try {
      if (url.includes('login_error') || url.includes('invalid_request')) {
        const data = {
          type: ErrorMsgTypes.Error,
          payload: { status: 555 },
        };
        dispatch(showAlertAction(data));
        return;
      }

      if (!url.toString().includes('logout')) {
        if (url.includes('reset-password')) {
          if (navigationRef.current?.isReady()) {
            navigationRef.current?.navigate(Pages.RESET_PASSWORD);
          }
        }
        if (url.includes('code') && url.includes('state')) {
          const queryParams = globalApplicationContext.parseUrlQueryParams(url);

          //needed in case of login from continue process
          if (navigationRef.current?.isReady()) {
            navigateAndSimpleReset(Pages.HOME_SCREEN);
          }

          dispatch(
            AuthModule.actions.authLoginRequestAction({
              queryParams,
            }),
          );

          dispatch(AuthModule.actions.clearAuthLogoutAction());
        }
      }

      processAdjustDeeplink(url);
      callback(url);
    } catch {
      throw new Error('App Navigator failed to handle deeplink');
    }
  });

/**
 * Used to navigating without the navigation prop
 * @see https://reactnavigation.org/docs/navigating-without-navigation-prop/
 *
 * You can add other navigation functions that you need and export them
 */
export const navigationRef = React.createRef<NavigationContainerRef<any>>();
export function navigateAndReset(routes = [], index = 0) {
  navigationRef.current?.dispatch(
    CommonActions.reset({
      index,
      routes,
    }),
  );
}

export function navigateAndSimpleReset(name: string, params?: object) {
  navigationRef.current?.dispatch(
    CommonActions.navigate({
      name,
      params,
    }),
  );
}

export const goBack = () => {
  if (navigationRef.current?.canGoBack()) {
    navigationRef.current?.goBack();
  }
};
