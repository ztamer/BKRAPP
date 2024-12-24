import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/theme';
import { navigationRef } from '@/navigators/utils';
import React, { useEffect, useRef, useState } from 'react';
import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import { AppAlert } from '@/components/organism';
import { OTPModal } from '@/screens/Modals';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { OneSignal } from 'react-native-onesignal';
import * as env from '../../env.json';
import * as AppInfoService from '@/services/appInfo';
import { isIOS } from '@/helpers/utils';
import FlagSecure from 'react-native-flag-secure-android';
import Config from 'react-native-config';
import ScreenGuardModule from 'react-native-screenguard';
import JailMonkey from 'jail-monkey';
import DeviceInfo from 'react-native-device-info';
import JailBreakScreen from '@/screens/JailBreakScreen/JailBreakScreen';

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
  //check if app is running in debug mode
  const isDebugMode = await JailMonkey.isDebuggedMode();
  if (isDebugMode) {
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

function ApplicationNavigator() {
  const { navigationTheme } = useTheme();
  const { user } = useCurrentUser(true);

  const [isJailBroken, setIsJailBroken] = useState(false);

  useEffect(() => {
    if (user?.userApp?.user?.id && env.ONESIGNAL_APP_ID) {
      OneSignal.login(
        `${user.userApp.user.name}-${AppInfoService.getDeviceUUIDAsString()}`,
      );
    }
  }, [user]);

  useEffect(() => {
    configureScreenShotAndroid();
    (async () => {
      const jailBroken = await configureJailBreak();
      if (jailBroken) {
        setIsJailBroken(jailBroken);
      }
    })();
  }, []);

  const routeName = useRef<string>('');

  const onStateChange = () => {
    const currentRouteName = navigationRef?.current?.getCurrentRoute()?.name;
    routeName.current = currentRouteName ?? '';
  };
  const onNavigationContainerReady = (): void => {
    routeName.current = navigationRef?.current?.getCurrentRoute()?.name ?? '';
  };

  if (isJailBroken) {
    return <JailBreakScreen />;
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navigationTheme}
      onReady={onNavigationContainerReady}
      onStateChange={onStateChange}>
      <OnboardingStackNavigator />
      <AppAlert />
      <OTPModal />
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
