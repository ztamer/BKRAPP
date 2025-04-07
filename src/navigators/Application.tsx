import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/theme';
import { navigationRef } from '@/navigators/utils';
import React, { useRef } from 'react';
import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import { AppAlert } from '@/components/organism';
import { OTPModal } from '@/screens/Modals';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { configureScreenShotIOS } from '@/helpers/security-utils';

// import useBackgroundAuth from '@/hooks/useBackgroundAuth';

configureScreenShotIOS();

function ApplicationNavigator() {
  const { navigationTheme } = useTheme();
  useCurrentUser(true); //used to logout on init
  // useBackgroundAuth();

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
