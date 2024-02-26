import { useEffect } from 'react';
import { ApplicationScreenProps } from '@/types/navigation';
import { Modals, Pages } from '@/enums/Pages';
import { LoaderModule } from '@/store/localStore';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import * as WebBrowser from 'expo-web-browser';
import { CurrentUser } from '@/types/schemas/types';
import { BackHandler, Platform } from 'react-native';

const LoginScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOGIN_SCREEN>) => {
  const dispatch = useDispatch();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const keycloakStart = useSelector(
    AuthModule.selectors.getKeycloakProcessSelector,
  );

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  useEffect(() => {
    if (!currentUser) {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    dispatch(LoaderModule.actions.hideLoaderAction());
    if (isUserAuthenticated) {
      navigation.navigate(Modals.OTP_MODAL);
      dispatch(LoaderModule.actions.hideLoaderAction());
    } else {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  }, [isUserAuthenticated]);
  const handleBackButtonPress = () => {
    navigation.navigate(Pages.HOME_SCREEN);
    return true;
  };
  useEffect(() => {
    // Function to handle back button press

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
      const url = keycloakStart.redirectUrl as string;
      return await WebBrowser.openAuthSessionAsync(url);
    } catch (error: any) {
      console.error(error.message);
      return undefined;
    }
  };

  useEffect(() => {
    if (keycloakStart.redirectUrl) {
      void openLink();
    }
  }, [keycloakStart]);
  return null;
};
export default LoginScreen;
