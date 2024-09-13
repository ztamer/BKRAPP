import React from 'react';
import {
  CommonActions,
  NavigationContainerRef,
} from '@react-navigation/native';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { Linking } from 'react-native';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import globalState from '@/store';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import globalApplicationContext from '@/store/globalApplicationContext';
import { Pages } from '@/enums/Pages';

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

      // const { requestId, handoverToken } =
      //   globalApplicationContext.getBodyLogin(url.toString());
      // if (requestId) {
      //   dispatch(
      //     AuthModule.actions.getChallengeInfoAction({
      //       pathVariable: { requestId },
      //       queryParams: { 'handover-token': handoverToken },
      //     }),
      //   );
      // } else if (handoverToken) {
      //   dispatch(AuthModule.actions.whoAmiAction({ handoverToken }));
      // }

      if (!url.toString().includes('logout')) {
        // const queryParams = globalApplicationContext.parseUrlQueryParams(url);
        // if (
        //   queryParams &&
        //   queryParams.code &&
        //   queryParams.iss &&
        //   queryParams.session_state &&
        //   queryParams.state
        // ) {
        //   dispatch(AuthModule.actions.authLoginRequestAction(queryParams));
        // } else {
        //   dispatch(AuthModule.actions.whoAmiAction());
        // }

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
        }
      }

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
