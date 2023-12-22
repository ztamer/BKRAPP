import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import {
  Startup,
  Scanner,
  WelcomeScreen,
  TipsScreen,
  OTPScreen,
  RegistrationScreen,
} from '@/screens';
import { useTheme } from '@/theme';

import type { ApplicationStackParamList } from '@/types/navigation';
import { navigationRef } from '@/navigators/utils';
import { useRef } from 'react';
import { Pages } from '@/enums/Pages';

const Stack = createStackNavigator<ApplicationStackParamList>();

function ApplicationNavigator() {
  const { variant, navigationTheme } = useTheme();

  const routeName = useRef<string>('');
  const onStateChange = () => {
    // const previousRouteName = routeName.current;
    const currentRouteName = navigationRef?.current?.getCurrentRoute()?.name;
    /* handle Nav State changes */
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
      <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
        <Stack.Screen name={Pages.WELCOME_SCREEN} component={WelcomeScreen} />
        <Stack.Screen name={Pages.SCANNER_SCREEN} component={Scanner} />
        <Stack.Screen name={Pages.STARTUP_SCREEN} component={Startup} />
        <Stack.Screen name={Pages.TIPS_SCREEN} component={TipsScreen} />
        <Stack.Screen name={Pages.OTP_SCREEN} component={OTPScreen} />
        <Stack.Screen
          name={Pages.REGISTRATION_SCREEN}
          component={RegistrationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
