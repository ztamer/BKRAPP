import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { BackHandler, Linking, Platform } from 'react-native';
import { AuthModule, LoaderModule } from '@/store/localStore';
import * as WebBrowser from 'expo-web-browser';
import { CurrentUser } from '@/types/schemas/types';
import { useNavigation } from '@react-navigation/native';
import { isIOS } from '@/helpers/utils';
import globalApplicationContext from '@/store/globalApplicationContext';
import { useCurrentUser } from './useCurrentUser';
import { Navigator, Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';
import { startLocalFingerPrintAction } from '@/store/localStore/authLocalStore/action';
import useBackgroundAuth from './useBackgroundAuth';

export function useLoginScreenLogic() {
  const dispatch = useDispatch();
  const navigation = useNavigation<AppScreenProps<any>['navigation']>();
  const { isUserAuthenticated } = useCurrentUser();
  const { setShouldTriggerAuth } = useBackgroundAuth();

  const path = useSelector(AuthModule.selectors.getKeycloakProcessSelector);
  const logoutUrl = useSelector(AuthModule.selectors.getLogoutUrl);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    const openLogoutBrowse = () => {
      if (logoutUrl?.redirectUrl) {
        fetch(logoutUrl.redirectUrl as string, {
          method: 'GET',
        });
        // Uncomment the following lines if you want to open the logout URL in a web browser
        // This is commented out to prevent unwanted browser opening during logout
        // await WebBrowser.openAuthSessionAsync(
        //   logoutUrl?.redirectUrl as string,
        //   null,
        //   {
        //     preferEphemeralSession: true,
        //   },
        // );
        globalApplicationContext.setIsLoggedIn(false);
        navigation.navigate(Pages.HOME_SCREEN);
      }
      dispatch(AuthModule.actions.clearAuthLogoutAction());
    };

    openLogoutBrowse();
  }, [logoutUrl]);

  useEffect(() => {
    setShouldTriggerAuth(false);
    openLink();
  }, [isUserAuthenticated, path, path?.redirectUrl, dispatch]);

  const handleBackButtonPress = () => {
    navigation.goBack();
    return true;
  };

  useEffect(() => {
    if (Platform.OS === 'android') {
      BackHandler.addEventListener('hardwareBackPress', handleBackButtonPress);
    }

    return () => {
      if (Platform.OS === 'android') {
        BackHandler.removeEventListener(
          'hardwareBackPress',
          handleBackButtonPress,
        );
      }
    };
  }, [navigation]);

  const startKeyClockLogin = () => {
    if (!isUserAuthenticated && !currentUser) {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  };

  const openLink = async () => {
    try {
      dispatch(LoaderModule.actions.hideLoaderAction());
      if (!isUserAuthenticated && path && path.redirectUrl) {
        const result = await WebBrowser.openAuthSessionAsync(
          `${path.redirectUrl as string}&ui_locales=${
            i18next.language ?? Languages.EN
          }`,
          'mob://',
          {
            enableBarCollapsing: true,
            showInRecents: false,
            showTitle: false,
            windowName: 'signup/login',
            preferEphemeralSession: true,
            presentationStyle:
              WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
          },
        );
        if (
          result.type === WebBrowser.WebBrowserResultType.CANCEL ||
          WebBrowser.WebBrowserResultType.DISMISS
        ) {
          dispatch(AuthModule.actions.clearKeycloakLogin());
        }

        if (
          result &&
          result.type === 'success' &&
          result.url === 'mob://bio-auth'
        ) {
          dispatch(startLocalFingerPrintAction());
        }

        if (
          result &&
          result.type === 'success' &&
          result.url === 'mob://how-it-works'
        ) {
          navigation.navigate(Navigator.PROFILE, {
            screen: Pages.HOW_IT_WORKS,
          });
        }

        if (isIOS && result) {
          return await Linking.openURL((result as any)?.url as string);
        }
        return result;

        // return await WebBrowser.openAuthSessionAsync(path.redirectUrl);
      }
      return null;
    } catch (error: any) {
      console.error('LOGIN ERROR --', error.message);
      return undefined;
    }
  };

  return { startKeyClockLogin };
}
