import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/theme';
import { navigationRef } from '@/navigators/utils';
import React, { useEffect, useRef } from 'react';
import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import { AppAlert } from '@/components/organism';
import { OTPModal } from '@/screens/Modals';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { OneSignal } from 'react-native-onesignal';
import * as AppInfoService from '@/services/appInfo';
import * as env from '../../env.json';

function ApplicationNavigator() {
  const { navigationTheme } = useTheme();

  const { user } = useCurrentUser(true);

  useEffect(() => {
    if (user?.userApp?.user?.id && env.ONESIGNAL_APP_ID) {
      OneSignal.login(user.userApp.user.id.toString?.());
      OneSignal.User.addTag('deviceId', AppInfoService.getDeviceUUIDAsString());
    }
  }, [user]);

  const routeName = useRef<string>('');

  const onStateChange = () => {
    const currentRouteName = navigationRef?.current?.getCurrentRoute()?.name;
    routeName.current = currentRouteName ?? '';
  };
  const onNavigationContainerReady = (): void => {
    routeName.current = navigationRef?.current?.getCurrentRoute()?.name ?? '';
  };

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
