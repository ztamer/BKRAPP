import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { BackHandler, Platform } from 'react-native';
import { LoaderModule } from '@/store/localStore';
import { AuthModule } from '@retail/rise-frontend-state-management';
import * as WebBrowser from 'expo-web-browser';
import { CurrentUser } from '@/types/schemas/types';
import { useNavigation } from '@react-navigation/native';

export function useLoginScreenLogic() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const path = useSelector(AuthModule.selectors.getKeycloakProcessSelector);
  const logoutUrl = useSelector(AuthModule.selectors.getLogoutUrl);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    if (logoutUrl?.redirectUrl) {
      void WebBrowser.openBrowserAsync(logoutUrl?.redirectUrl as string);
    }
  }, [logoutUrl]);

  useEffect(() => {
    dispatch(LoaderModule.actions.hideLoaderAction());
    if (!isUserAuthenticated && !currentUser) {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  }, [isUserAuthenticated, currentUser, navigation, dispatch]);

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

  const openLink = async () => {
    try {
      dispatch(AuthModule.actions.startKeycloakLogin());

      if (!isUserAuthenticated && path && path.redirectUrl) {
        return await WebBrowser.openAuthSessionAsync(
          path.redirectUrl as string,
          'mob://',
          {
            enableBarCollapsing: true,
            showInRecents: false,
            showTitle: false,
            windowName: 'signup/login',
            presentationStyle:
              WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
          },
        );
        // return await WebBrowser.openAuthSessionAsync(path.redirectUrl);
      }
      return null;
    } catch (error: any) {
      console.error('LOGIN ERROR --', error.message);
      return undefined;
    }
  };

  return { openLink };
}
