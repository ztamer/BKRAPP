import { useEffect, useState } from 'react';
import { AppState, Alert } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

const useBackgroundAuth = () => {
  const [appState, setAppState] = useState(AppState.currentState);
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [isBiometricsEnrolled, setIsBiometricsEnrolled] = useState(false);

  useEffect(() => {
    void (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      if (compatible) {
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        setIsBiometricsEnrolled(isEnrolled);
      }
      setIsBiometricSupported(compatible);
    })();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (appState.match(/inactive|background/) && nextAppState === 'active') {
        authenticateUser();
      }
      setAppState(nextAppState);
    });

    return () => subscription.remove();
  }, [appState]);

  const authenticateUser = async () => {
    if (!(isBiometricSupported && isBiometricsEnrolled)) {
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to continue',
      fallbackLabel: 'Use passcode',
      disableDeviceFallback: false,
    });

    if (!result.success) {
      Alert.alert('Authentication failed', 'Please try again.');
    }
  };
};

export default useBackgroundAuth;
