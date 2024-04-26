import { NavigationContainer } from '@react-navigation/native';

import { useTheme } from '@/theme';

import { navigationRef } from '@/navigators/utils';
import React, { useRef } from 'react';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import BottomTabNavigator from '@/navigators/TabNavigator';
import { AppAlert } from '@/components/organism';

function ApplicationNavigator() {
  const { navigationTheme } = useTheme();
  const routeName = useRef<string>('');
  const onStateChange = () => {
    const currentRouteName = navigationRef?.current?.getCurrentRoute()?.name;
    routeName.current = currentRouteName ?? '';
  };
  const onNavigationContainerReady = (): void => {
    routeName.current = navigationRef?.current?.getCurrentRoute()?.name ?? '';
  };

  // eslint-disable-next-line @typescript-eslint/naming-convention,@typescript-eslint/no-unused-vars
  const [onBoarding, _setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);
  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navigationTheme}
      onReady={onNavigationContainerReady}
      onStateChange={onStateChange}>
      {!onBoarding ? <OnboardingStackNavigator /> : <BottomTabNavigator />}
      <AppAlert />
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
