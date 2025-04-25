import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useMMKVBoolean, useMMKVString } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import { AuthModule } from '@/store/localStore';
import { useCurrentUser } from './useCurrentUser';
import { SharedStorageKeys } from '@/localStorage';

const useBackgroundAuth = (addEventListener?: boolean) => {
  const dispatch = useDispatch();
  const { isUserAuthenticated } = useCurrentUser();
  const [, setIsLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);
  const [enrolledUser] = useMMKVString(SharedStorageKeys.ENROLLED_USER);

  const shouldTriggerAuth = useRef<boolean>(true);

  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [isBiometricsEnrolled, setIsBiometricsEnrolled] = useState(false);

  useFocusEffect(() => {
    (async () => {
      if (!addEventListener) return;
      if (isBiometricSupported && isBiometricsEnrolled) return;
      if (!isUserAuthenticated) return;

      const compatible = await LocalAuthentication.hasHardwareAsync();
      if (compatible) {
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        setIsBiometricsEnrolled(isEnrolled);
      }
      setIsBiometricSupported(compatible);
    })();
  });

  // This should be disabled for now unless the client wants it as a feature
  // useFocusEffect(() => {
  //   const subscription =
  //     addEventListener &&
  //     isUserAuthenticated &&
  //     isBiometricSupported &&
  //     isBiometricsEnrolled
  //       ? AppState.addEventListener('change', nextAppState => {
  //           const prevAppState = appState.current;
  //           appState.current = nextAppState;

  //           if (
  //             prevAppState === 'active' &&
  //             nextAppState.match(/inactive|background/)
  //           ) {
  //             backgroundTime.current = Date.now();
  //           }

  //           if (
  //             prevAppState.match(/inactive|background/) &&
  //             nextAppState === 'active'
  //           ) {
  //             const now = Date.now();
  //             const timeAway = now - (backgroundTime.current || now);

  //             const threshold = 1000;

  //             if (shouldTriggerAuth.current && timeAway > threshold) {
  //               authenticateUser();
  //             }
  //           }
  //         })
  //       : { remove: () => {} };

  //   return () => subscription.remove();
  // });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const authenticateUser = async () => {
    if (!(isBiometricSupported && isBiometricsEnrolled && enrolledUser)) return;

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to continue',
      fallbackLabel: 'Use passcode',
      disableDeviceFallback: false,
      cancelLabel: 'Cancel',
    });

    if (!result.success) {
      dispatch(AuthModule.actions.authLogoutRequestAction());
      setIsLoggedIn(false);

      if (result.error === 'app_cancel' || result.error === 'user_cancel') {
        return;
      }

      Alert.alert('Authentication failed', 'Please try again.');
    }
  };

  /**
   * in case of we don't want to trigger biometric auth (exp. webbrowser or gallery)
   */
  const setShouldTriggerAuth = (value: boolean) => {
    shouldTriggerAuth.current = value;
  };

  return {
    setShouldTriggerAuth,
  };
};

export default useBackgroundAuth;
