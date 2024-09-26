import { Modals, Navigator, Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import {
  AdvancePayment,
  BranchLocatorScreen,
  CardVerificationScreen,
  ChangeMobileNumberOrEmail,
  DependentDetails,
  EditEmailMobile,
  EditPassword,
  FAQsScreen,
  HomeScreen,
  LoadingScreen,
  LoanRequestDetails,
  LoansDetailsScreen,
  LoanSimulationScreen,
  LoansListScreen,
  LoanValidationScreen,
  MakePayment,
  MerchantDetailsScreen,
  MerchantListScreen,
  MyLoansScreen,
  NativeLoanSimulator,
  NotificationScreen,
  PaymentMethodsScreen,
  PaymentPage,
  PaymentScreen,
  ProfileScreen,
  RegistrationScreen,
  SavedCardsScreen,
  Scanner,
  SearchMerchant,
  SelectPaymentCard,
  TermsAndConditionsScreen,
  TipsScreen,
  UploadedDocuments,
  UserInformationScreen,
  UserProfileDetails,
} from '@/screens';
import HowItWorks from '@/screens/HowItWorks/HowItWorks';
import CongratsScreen from '@/screens/LoanSimulation/CongratsScreen';
import DocsNeededScreen from '@/screens/LoanSimulation/FeedbackScreens/DocsNeededScreen';
import LoanEnhancementSuccessScreen from '@/screens/LoanSimulation/FeedbackScreens/EnhancementSuccessScreen';
import LoanPaymentPlanSuccessScreen from '@/screens/LoanSimulation/FeedbackScreens/LoanPlanSuccessScreen';
import ProcessErrorScreen from '@/screens/LoanSimulation/FeedbackScreens/ProcessErrorScreen';
import SubmitSuccessScreen from '@/screens/LoanSimulation/FeedbackScreens/SubmitSuccessScreen';
import RequestDetailsScreen from '@/screens/LoanSimulation/RequestDetailsScreen';
import { OTPModal, PinCodeModal } from '@/screens/Modals';
import NoNetworkScreen from '@/screens/NoNetworkScreen/NoNetworkScreen';
import PaymentCardsScreen from '@/screens/ProfileScreen/PaymentCardsScreen';
import { useTheme } from '@/theme';
import {
  ApplicationStackParamList,
  LoanSimulatorStackParamList,
  OnboardingFeedbackStackParamList,
  OnboardingStackParamList,
  PaymentLoansStackParamList,
  UserLoansStackParamList,
  UserProfileStackParamList,
} from '@/types/navigation';
import {
  createStackNavigator,
  StackNavigationOptions,
} from '@react-navigation/stack';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useSelector } from 'react-redux';
import BottomTabNavigator from './TabNavigator';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import useAutoNavigation from '@/hooks/useAutoNavigation';

function MainStackNavigator() {
  const Stack = createStackNavigator<
    ApplicationStackParamList & OnboardingFeedbackStackParamList
  >();
  const screenOptionStyle: StackNavigationOptions = {
    headerShown: false,
  };
  const { variant } = useTheme();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  return (
    <Stack.Navigator
      key={variant}
      screenOptions={screenOptionStyle}
      initialRouteName={Pages.HOME_SCREEN}>
      <Stack.Screen name={Pages.HOME_SCREEN} component={HomeScreen} />
      <Stack.Screen
        name={Pages.NOTIFICATION_SCREEN}
        component={NotificationScreen}
      />

      {!isUserAuthenticated && (
        <>
          <Stack.Screen
            name={Pages.REGISTRATION_SCREEN}
            component={RegistrationScreen}
          />
          <Stack.Screen name={Pages.SCANNER_SCREEN} component={Scanner} />
        </>
      )}
      <Stack.Screen name={Pages.MERCHANT_LIST} component={MerchantListScreen} />
      <Stack.Screen
        name={Pages.LOAN_SIMULATION_SCREEN}
        component={LoanSimulationScreen}
      />
      <Stack.Screen
        name={Pages.LOAN_VALIDATION_SCREEN}
        component={LoanValidationScreen}
      />
      <Stack.Screen
        name={Pages.DEPENDENT_DETAILS_SCREEN}
        component={DependentDetails}
      />
      <Stack.Screen
        name={Pages.MERCHANT_DETAILS_SCREEN}
        component={MerchantDetailsScreen}
      />
      <Stack.Screen
        name={Pages.USER_INFORMATION_SCREEN}
        component={UserInformationScreen}
      />
      <Stack.Screen
        name={Navigator.SIMULATOR}
        component={SimulatorStackNavigator}
      />
      <Stack.Screen
        name={Pages.CHANGE_MOBILE_OR_EMAIL}
        component={ChangeMobileNumberOrEmail}
      />
      <Stack.Screen name={Pages.SEARCH_SCREEN} component={SearchMerchant} />
      <Stack.Group screenOptions={{ presentation: 'transparentModal' }}>
        <Stack.Screen name={Modals.OTP_MODAL} component={OTPModal} />
        <Stack.Screen name={Modals.PIN_CODE_MODAL} component={PinCodeModal} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name={Pages.CONGRATS} component={CongratsScreen} />
        <Stack.Screen
          name={Pages.LOAN_ONBOARDING_REQUEST_DETAILS}
          component={RequestDetailsScreen}
        />
        <Stack.Screen
          name={Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS}
          component={SubmitSuccessScreen}
        />
      </Stack.Group>
      <Stack.Screen name={Pages.NO_NETWORK} component={NoNetworkScreen} />
      <Stack.Screen name={Pages.PROCESS_ERROR} component={ProcessErrorScreen} />
      <Stack.Screen
        name={Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN}
        component={LoanPaymentPlanSuccessScreen}
      />
      <Stack.Screen
        name={Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN}
        component={LoanEnhancementSuccessScreen}
      />
      <Stack.Screen
        name={Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN}
        component={DocsNeededScreen}
      />
    </Stack.Navigator>
  );
}

function LoanStackNavigator() {
  const Stack = createStackNavigator<UserLoansStackParamList>();
  const { isUserAuthenticated } = useCurrentUser();

  const screenOptionStyle = {
    headerShown: false,
  };
  const { variant } = useTheme();
  return (
    <Stack.Navigator
      key={variant}
      screenOptions={screenOptionStyle}
      initialRouteName={
        isUserAuthenticated ? Pages.LOANS_LIST : Pages.MY_LOANS
      }>
      {!isUserAuthenticated ? (
        <Stack.Screen name={Pages.MY_LOANS} component={MyLoansScreen} />
      ) : (
        <Stack.Group>
          <Stack.Screen name={Pages.LOANS_LIST} component={LoansListScreen} />
          <Stack.Screen
            name={Pages.LOAN_DETAILS}
            component={LoansDetailsScreen}
          />
          <Stack.Screen
            name={Pages.LOAN_REQUEST_DETAILS}
            component={LoanRequestDetails}
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
}

function OnboardingStackNavigator() {
  const Stack = createStackNavigator<OnboardingStackParamList>();

  const screenOptionStyle = {
    headerShown: false,
  };
  const { variant } = useTheme();
  const [onBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const { shouldNavigateToHome } = useAutoNavigation();

  return (
    <Stack.Navigator
      key={variant}
      screenOptions={screenOptionStyle}
      initialRouteName={Pages.SPLASH}>
      {!shouldNavigateToHome && (
        <Stack.Screen name={Pages.SPLASH} component={LoadingScreen} />
      )}
      {!onBoarding && (
        <Stack.Screen name={Pages.TIPS_SCREEN} component={TipsScreen} />
      )}
      <Stack.Screen name={Navigator.APP} component={BottomTabNavigator} />
    </Stack.Navigator>
  );
}

function SimulatorStackNavigator() {
  const Stack = createStackNavigator<LoanSimulatorStackParamList>();

  const screenOptionStyle = {
    headerShown: false,
  };
  const { variant } = useTheme();
  return (
    <Stack.Navigator key={variant} screenOptions={screenOptionStyle}>
      <Stack.Screen
        name={Pages.NATIVE_LOAN_SIMULATION_SCREEN}
        component={NativeLoanSimulator}
      />
    </Stack.Navigator>
  );
}

function ProfileStackNavigator() {
  const Stack = createStackNavigator<UserProfileStackParamList>();

  const screenOptionStyle = {
    headerShown: false,
  };
  const { variant } = useTheme();
  return (
    <Stack.Navigator
      key={variant}
      screenOptions={screenOptionStyle}
      initialRouteName={Pages.PROFILE_SCREEN}>
      <Stack.Screen name={Pages.PROFILE_SCREEN} component={ProfileScreen} />
      <Stack.Screen
        name={Pages.USER_PROFILE_DETAILS_SCREEN}
        component={UserProfileDetails}
      />
      <Stack.Screen
        name={Pages.PAYMENT_CARDS_SCREEN}
        component={PaymentCardsScreen}
      />
      <Stack.Screen
        name={Pages.BRANCH_LOCATOR_SCREEN}
        component={BranchLocatorScreen}
      />
      <Stack.Screen name={Pages.FAQ_SCREEN} component={FAQsScreen} />

      <Stack.Screen
        name={Pages.TERMS_CONDITIONS_SCREEN}
        component={TermsAndConditionsScreen}
      />
      <Stack.Screen
        name={Pages.UPLOADED_DOCUMENTS}
        component={UploadedDocuments}
      />
      <Stack.Screen name={Pages.HOW_IT_WORKS} component={HowItWorks} />
      <Stack.Screen
        name={Pages.EDIT_MOBILE_OR_EMAIL}
        component={EditEmailMobile}
      />
      <Stack.Screen name={Pages.EDIT_PASSWORD} component={EditPassword} />
      <Stack.Screen
        name={Pages.PAYMENT_METHODS}
        component={PaymentMethodsScreen}
      />
      <Stack.Screen
        name={Pages.SAVED_CARDS_SCREEN}
        component={SavedCardsScreen}
      />
    </Stack.Navigator>
  );
}

function PaymentStackNavigator() {
  const Stack = createStackNavigator<PaymentLoansStackParamList>();

  const screenOptionStyle = {
    headerShown: false,
  };
  const { variant } = useTheme();

  return (
    <Stack.Navigator key={variant} screenOptions={screenOptionStyle}>
      <Stack.Group>
        <Stack.Screen name={Pages.MAKE_PAYMENT} component={MakePayment} />
        <Stack.Screen
          name={Pages.SELECT_PAYMENT_CARD}
          component={SelectPaymentCard}
        />
        <Stack.Screen name={Pages.ADVANCE_PAYMENT} component={AdvancePayment} />
        <Stack.Screen name={Pages.PAYMENT_PAGE} component={PaymentPage} />
        <Stack.Screen
          name={Pages.CARD_VERIFICATION_PAGE}
          component={CardVerificationScreen}
        />
        <Stack.Screen
          name={Pages.PAYMENT_CONFIRMATION}
          component={PaymentScreen}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
}

export {
  LoanStackNavigator,
  MainStackNavigator,
  OnboardingStackNavigator,
  PaymentStackNavigator,
  ProfileStackNavigator,
  SimulatorStackNavigator,
};
