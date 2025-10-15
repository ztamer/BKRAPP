import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { useEffect } from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { sharedLocalStorage } from '@/localStorage';
import Instana from '@instana/react-native-agent';
import { INSTANA_KEY, INSTANA_URL } from '@/config/instana';
import { BiometricProvider } from '@/contexts/BiometricContext';
import { GlobalLoader } from '@/components/molecules';
import { defaultDeeplinkHandle } from './navigators/utils';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import env from '../env.json';
import { LoggerService } from '@platform/rise-frontend-core';
import * as AppInfoService from '@/services/appInfo';
import { initializeAdjust } from '@/services/adjustService';
import { ScrollProvider } from './store/ScrollContext';
import Toast from 'react-native-toast-message';
import SuccessToastProfileEdit from './screens/ProfileScreen/SuccessToastProfileEdit';
import { LogBox } from 'react-native';

// This is a workaround to suppress warning from react-native-render-html package
if (__DEV__) {
  const ignoreErrors = ['Support for defaultProps will be removed'];

  const error = console.error;
  console.error = (...arg) => {
    for (const error of ignoreErrors) if (arg[0].includes(error)) return;
    error(...arg);
  };

  LogBox.ignoreLogs(ignoreErrors);
}

export const storage = sharedLocalStorage;

LoggerService?.setLevel('error');

const configureIstana = () => {
  //  if (env?.ENABLE_INSTANA) {
  //  Instana.setup(INSTANA_KEY, INSTANA_URL, null);
  //  Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);
  // }
};
const configureOneSignal = () => {
  if (env?.ONESIGNAL_APP_ID?.length > 0) {
    OneSignal.Debug.setLogLevel(LogLevel.Warn);

    OneSignal.initialize(env.ONESIGNAL_APP_ID);

    OneSignal.Notifications.requestPermission(true).then(response => {
      LoggerService.log('OneSignal: requestPermission:', response);
    });

    AppInfoService.getDeviceUUIDAsString()
      .then(deviceId => {
        OneSignal.login(deviceId);
      })
      .catch(error => console.error('error configureOneSignal: ', error));
  }
};

const configureAdjust = () => {
  // Initialize Adjust SDK for analytics and attribution tracking
  initializeAdjust();
};

function App() {
  const store = globalState.getStore();

  const toastConfig = {
    updateToast: ({ props }: any) => {
      return <SuccessToastProfileEdit title={props?.title} />;
    },
  };

  useEffect(() => {
    configureIstana();
    configureOneSignal();
    configureAdjust();

    const subscribe = defaultDeeplinkHandle(url => url);
    return () => {
      subscribe.remove();
    };
  }, []);

  return (
    <BiometricProvider>
      <SafeAreaProvider>
        <ScrollProvider>
          <GestureHandlerRootView style={[{ flex: 1 }]}>
            <ThemeProvider storage={storage}>
              <Provider store={store}>
                <BottomSheetModalProvider>
                  <ApplicationNavigator />
                  <Toast config={toastConfig} />
                  <GlobalLoader />
                </BottomSheetModalProvider>
              </Provider>
            </ThemeProvider>
          </GestureHandlerRootView>
        </ScrollProvider>
      </SafeAreaProvider>
    </BiometricProvider>
  );
}

export default App;
