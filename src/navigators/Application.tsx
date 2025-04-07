import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/theme';
import { navigationRef } from '@/navigators/utils';
import React, { useEffect, useRef, useState } from 'react';
import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import { AppAlert } from '@/components/organism';
import { OTPModal } from '@/screens/Modals';
import JailBreakScreen from '@/screens/JailBreakScreen/JailBreakScreen';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import {
  configureJailBreak,
  configureScreenShotAndroid,
  configureScreenShotIOS,
  freeRaspActions,
  freeRaspConfig,
} from '@/helpers/security-utils';
import { useFreeRasp } from 'freerasp-react-native';
// import useBackgroundAuth from '@/hooks/useBackgroundAuth';

configureScreenShotIOS();

function ApplicationNavigator() {
  const { navigationTheme } = useTheme();
  useCurrentUser(true); //used to logout on init
  // useBackgroundAuth();

  const [isJailBroken, setIsJailBroken] = useState(false);

  useFreeRasp(freeRaspConfig, freeRaspActions(setIsJailBroken));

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
