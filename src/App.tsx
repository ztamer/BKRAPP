import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { initializeMMKVFlipper } from 'react-native-mmkv-flipper-plugin';
import React, { useEffect, useState } from 'react';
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
import { ScrollProvider } from './store/ScrollContext';
import FlagSecure from 'react-native-flag-secure-android';
import Config from 'react-native-config';
import { isIOS } from './helpers/utils';
import ScreenGuardModule from 'react-native-screenguard';
import JailMonkey from 'jail-monkey';
import { BaseText } from './components/atoms';
import { TextVariant } from './components/atoms/BaseText/BaseText';
import DeviceInfo from 'react-native-device-info';

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

const configureIstana = () => {
  Instana.setup(INSTANA_KEY, INSTANA_URL, null);
  Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);
};
const configureOneSignal = () => {
  if (env?.ONESIGNAL_APP_ID?.length > 0) {
    OneSignal.Debug.setLogLevel(LogLevel.Warn);

    OneSignal.initialize(env.ONESIGNAL_APP_ID);

    OneSignal.Notifications.requestPermission(true).then(response => {
      LoggerService.log('OneSignal: requestPermission:', response);
    });
    OneSignal.User.addTag('deviceId', AppInfoService.getDeviceUUIDAsString());
  }
};
const configureScreenShotAndroid = () => {
  if (isIOS) {
    return;
  }

  if (Config.ENABLE_SCREENSHOT_PROTECTION === 'true') {
    FlagSecure.activate();
  } else {
    FlagSecure.deactivate();
  }
};
const configureScreenShotIOS = () => {
  if (Config.ENABLE_SCREENSHOT_PROTECTION === 'true' && isIOS) {
    ScreenGuardModule.register({
      backgroundColor: '#C3D72D',
      timeAfterResume: 2000,
    });
  }
};
const configureJailBreak = async () => {
  let isJailBroken = false;

  if (Config.ENABLE_JAILBREAK_PROTECTION !== 'true') {
    return false;
  }

  // is this device JailBroken on iOS/Android?
  if (JailMonkey.isJailBroken()) {
    isJailBroken = true;
  }
  // Can this device mock location - no need to root!
  if (JailMonkey.canMockLocation()) {
    isJailBroken = true;
  }
  // (ANDROID ONLY) Check if application is running on external storage
  if (!isIOS && JailMonkey.isOnExternalStorage()) {
    isJailBroken = true;
  }
  //check if app is running on emlator
  const isEmulator = await DeviceInfo.isEmulator();
  if (isEmulator) {
    isJailBroken = true;
  }

  return isJailBroken;
};

configureScreenShotIOS();

function App() {
  const store = globalState.getStore();

  const [isJailBroken, setIsJailBroken] = useState(false);

  useEffect(() => {
    configureIstana();
    configureOneSignal();
    configureScreenShotAndroid();
    (async () => {
      const jailBroken = await configureJailBreak();
      if (jailBroken) {
        setIsJailBroken(jailBroken);
      }
    })();

    const subscribe = defaultDeeplinkHandle(url => url);
    return () => {
      subscribe.remove();
    };
  }, []);

  if (isJailBroken) {
    return (
      <BaseText variant={TextVariant.H1} color={'error'}>
        Device is Rooted/JailBroken
      </BaseText>
    );
  }

  return (
    <BiometricProvider>
      <SafeAreaProvider>
        <ScrollProvider>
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
        </ScrollProvider>
      </SafeAreaProvider>
    </BiometricProvider>
  );
}

export default App;
