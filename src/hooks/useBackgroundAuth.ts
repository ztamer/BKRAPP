import { useRef, useState } from 'react';
import { AppState, Alert } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useCurrentUser } from './useCurrentUser';

const useBackgroundAuth = (addEventListener?: boolean) => {
  const dispatch = useDispatch();
  const { isUserAuthenticated } = useCurrentUser();
  const [, setIsLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);

  const appState = useRef(AppState.currentState);
  const backgroundTime = useRef<number | null>(null);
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

  useFocusEffect(() => {
    const subscription =
      addEventListener &&
      isUserAuthenticated &&
      isBiometricSupported &&
      isBiometricsEnrolled
        ? AppState.addEventListener('change', nextAppState => {
            const prevAppState = appState.current;
            appState.current = nextAppState;

            if (
              prevAppState === 'active' &&
              nextAppState.match(/inactive|background/)
            ) {
              backgroundTime.current = Date.now();
            }

            if (
              prevAppState.match(/inactive|background/) &&
              nextAppState === 'active'
            ) {
              const now = Date.now();
              const timeAway = now - (backgroundTime.current || now);

              const threshold = 1000;

              if (shouldTriggerAuth.current && timeAway > threshold) {
                authenticateUser();
              }
            }
          })
        : { remove: () => {} };

    return () => subscription.remove();
  });

  const authenticateUser = async () => {
    if (!(isBiometricSupported && isBiometricsEnrolled)) return;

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
