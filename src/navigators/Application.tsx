import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import {
  AdditionalInformationScreen,
  LoginScreen,
  RegistrationScreen,
  Scanner,
  Startup,
  TipsScreen,
  WelcomeScreen,
  HomeScreen,
  OrganizationDetailsScreen,
  LoanSimulationScreen,
  DependentDetails,
  ValifyRecapInformationScreen,
  LoansListScreen,
  LoansDetailsScreen,
} from '@/screens';
import { useTheme } from '@/theme';

import type { ApplicationStackParamList } from '@/types/navigation';
import { navigationRef } from '@/navigators/utils';
import { useRef } from 'react';
import { Modals, Pages } from '@/enums/Pages';
import { OTPModal, PinCodeModal } from '@/screens/Modals';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import LoanValidation from '@/screens/LoanSimulation/LoanValidation';

const Stack = createStackNavigator<ApplicationStackParamList>();

function ApplicationNavigator() {
  const { variant, navigationTheme } = useTheme();

  // eslint-disable-next-line @typescript-eslint/naming-convention,@typescript-eslint/no-unused-vars
  const [onBoarding, _setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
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
        {!onBoarding && (
          <>
            <Stack.Screen
              name={Pages.WELCOME_SCREEN}
              component={WelcomeScreen}
            />
            <Stack.Screen name={Pages.TIPS_SCREEN} component={TipsScreen} />
          </>
        )}
        <Stack.Screen name={Pages.HOME_SCREEN} component={HomeScreen} />
        {!isUserAuthenticated && (
          <>
            <Stack.Screen name={Pages.STARTUP_SCREEN} component={Startup} />
            <Stack.Screen
              name={Pages.REGISTRATION_SCREEN}
              component={RegistrationScreen}
            />
            <Stack.Screen name={Pages.LOGIN_SCREEN} component={LoginScreen} />
            <Stack.Screen name={Pages.SCANNER_SCREEN} component={Scanner} />
            <Stack.Screen
              name={Pages.ADDITIONAL_INFORMATION_SCREEN}
              component={AdditionalInformationScreen}
            />
            <Stack.Screen
              name={Pages.VALIFY_RECAP_INFORMATION_SCREEN}
              component={ValifyRecapInformationScreen}
            />
          </>
        )}
        <Stack.Screen name={Pages.LOANS_LIST} component={LoansListScreen} />
        <Stack.Screen
          name={Pages.LOAN_DETAILS}
          component={LoansDetailsScreen}
        />
        <Stack.Screen
          name={Pages.LOAN_SIMULATION_SCREEN}
          component={LoanSimulationScreen}
        />
        <Stack.Screen
          name={Pages.LOAN_VALIDATION_SCREEN}
          component={LoanValidation}
        />
        <Stack.Screen
          name={Pages.DEPENDENT_DETAILS_SCREEN}
          component={DependentDetails}
        />
        <Stack.Screen
          name={Pages.ORGANIZATION_DETAILS_SCREEN}
          component={OrganizationDetailsScreen}
        />
        <Stack.Group screenOptions={{ presentation: 'transparentModal' }}>
          <Stack.Screen name={Modals.OTP_MODAL} component={OTPModal} />
          <Stack.Screen name={Modals.PIN_CODE_MODAL} component={PinCodeModal} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
