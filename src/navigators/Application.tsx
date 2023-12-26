import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import {
  Startup,
  Scanner,
  WelcomeScreen,
  TipsScreen,
  RegistrationScreen,
  LoginScreen,
  PassCodeScreen,
} from '@/screens';
import { useTheme } from '@/theme';

import type { ApplicationStackParamList } from '@/types/navigation';
import { navigationRef } from '@/navigators/utils';
import { useRef } from 'react';
import { Modals, Pages } from '@/enums/Pages';
import { OTPModal } from '@/screens/Modals';

const Stack = createStackNavigator<ApplicationStackParamList>();

function ApplicationNavigator() {
  const { variant, navigationTheme } = useTheme();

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
      <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
        <Stack.Screen name={Pages.WELCOME_SCREEN} component={WelcomeScreen} />
        <Stack.Screen name={Pages.SCANNER_SCREEN} component={Scanner} />
        <Stack.Screen name={Pages.STARTUP_SCREEN} component={Startup} />
        <Stack.Screen name={Pages.TIPS_SCREEN} component={TipsScreen} />
        <Stack.Screen
          name={Pages.REGISTRATION_SCREEN}
          component={RegistrationScreen}
        />
        <Stack.Screen name={Pages.LOGIN_SCREEN} component={LoginScreen} />
        <Stack.Screen name={Pages.PASSCODE_SCREEN} component={PassCodeScreen} />
        <Stack.Group screenOptions={{ presentation: 'transparentModal' }}>
          <Stack.Screen name={Modals.OTP_MODAL} component={OTPModal} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
