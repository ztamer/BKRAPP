import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { initializeMMKVFlipper } from 'react-native-mmkv-flipper-plugin';
import React, { useEffect } from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { sharedLocalStorage } from '@/localStorage';
import Instana from '@instana/react-native-agent';
import { INSTANA_KEY, INSTANA_URL } from '@/config/instana';
import { BiometricProvider } from '@/contexts/BiometricContext';
import { GlobalLoader } from '@/components/molecules';
import { defaultDeeplinkHandle } from './navigators/utils';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import env from '../env.json';

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();

  useEffect(() => {
    Instana.setup(INSTANA_KEY, INSTANA_URL, null);
    Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);

    if (env?.ONESIGNAL_APP_ID?.length > 0) {
      OneSignal.Debug.setLogLevel(LogLevel.Verbose);
      console.log('🚀 ~ env.ONESIGNAL_APP_ID:', env?.ONESIGNAL_APP_ID);

      OneSignal.initialize('80557940-9aa1-46b4-9b8e-1346f55546cd');

      OneSignal.Notifications.requestPermission(true).then(response => {
        console.log('OneSignal: requestPermission:', response);
      });

      OneSignal.Debug.setAlertLevel(LogLevel.Error);
    }

    const subscribe = defaultDeeplinkHandle(url => url);
    return () => {
      subscribe.remove();
    };
  }, []);

  return (
    <BiometricProvider>
      <SafeAreaProvider>
        <GestureHandlerRootView style={[{ flex: 1 }]}>
          <ThemeProvider storage={storage}>
            <Provider store={store}>
              <BottomSheetModalProvider>
                <ApplicationNavigator />
                <GlobalLoader />
              </BottomSheetModalProvider>
            </Provider>
          </ThemeProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </BiometricProvider>
  );
}

export default App;
