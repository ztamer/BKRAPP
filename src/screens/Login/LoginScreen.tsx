import { useEffect } from 'react';
import { ApplicationScreenProps } from '@/types/navigation';
import { Modals, Pages } from '@/enums/Pages';
import { LoaderModule } from '@/store/localStore';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import * as WebBrowser from 'expo-web-browser';
import { CurrentUser } from '@/types/schemas/types';
import { BackHandler, Platform } from 'react-native';
import * as env from '../../../env.json';

const LoginScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOGIN_SCREEN>) => {
  const dispatch = useDispatch();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const path = useSelector(AuthModule.selectors.getKeycloakProcessSelector);
  const { GATEWAY_URL } = env;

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
  useEffect(() => {
    // Function to handle back button press
    const handleBackButtonPress = () => {
      navigation.navigate(Pages.HOME_SCREEN);
      return true;
    };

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

  useEffect(() => {
    if (path?.url) {
      const { url, token } = path;
      if (
        url &&
        typeof url === 'string' &&
        token &&
        typeof token === 'string'
      ) {
        void WebBrowser.openAuthSessionAsync(
          `${GATEWAY_URL}${url}?handover-token=${token}`,
        ).then(resp => {
          console.log('response ----', resp);
        });
      }
    }
  }, [path?.url]);

  return null;
};
export default LoginScreen;
