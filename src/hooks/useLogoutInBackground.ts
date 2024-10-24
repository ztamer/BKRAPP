import { AuthModule } from '@retail/rise-frontend-state-management';
import { useState, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as WebBrowser from 'expo-web-browser';
import { useCurrentUser } from './useCurrentUser';

/**
 * @deprecated used in ApplicationNavigator to logout in background
 */
const useLogoutInBackground = () => {
  const dispatch = useDispatch();

  const [appState, setAppState] = useState(AppState.currentState);
  const [shouldOpenBrowser, setShouldOpenBrowser] = useState(false);

  const { isUserAuthenticated } = useCurrentUser();

  const logoutResponse = useSelector(AuthModule.selectors.getLogoutUrl);

  useEffect(() => {
    if (logoutResponse?.redirectUrl) {
      setShouldOpenBrowser(true);
    }
  }, [logoutResponse]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (
        appState.match(/active|inactive/) &&
        nextAppState === 'background' &&
        isUserAuthenticated
      ) {
        dispatch(AuthModule.actions.authLogoutRequestAction());
      }

      if (
        appState === 'background' &&
        nextAppState === 'active' &&
        shouldOpenBrowser
      ) {
        if (logoutResponse?.redirectUrl) {
          WebBrowser.openBrowserAsync(logoutResponse.redirectUrl as string);
          setShouldOpenBrowser(false);
        }
      }

      setAppState(nextAppState);
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      subscription.remove();
    };
  }, [appState, isUserAuthenticated, shouldOpenBrowser, logoutResponse]);
};

export default useLogoutInBackground;
