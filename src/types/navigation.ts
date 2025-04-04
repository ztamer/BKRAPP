import { Modals, Navigator, Pages } from '@/enums/Pages';
import { IProcessErrorScreenProps } from '@/screens/LoanSimulation/FeedbackScreens/ProcessErrorScreen';
import { LoanRequest } from '@/types/schemas/loan';
import { IMerchantType, MerchantBranchDto } from '@/types/schemas/merchant';
import { NavigatorScreenParams } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/simulator/types';

export type ApplicationStackParamList = {
  [Navigator.ONBOARDING]: NavigatorScreenParams<OnboardingStackParamList>;
  [Navigator.SIMULATOR]: NavigatorScreenParams<LoanSimulatorStackParamList>;
  [Navigator.PROFILE]: NavigatorScreenParams<UserProfileStackParamList>;
  [Navigator.LOANS]: NavigatorScreenParams<UserLoansStackParamList>;
  [Navigator.PAYMENT]: NavigatorScreenParams<PaymentLoansStackParamList>;
  [Pages.SCANNER_SCREEN]: undefined;
  [Pages.SEARCH_SCREEN]: undefined;
  [Pages.REGISTRATION_SCREEN]: undefined;
  [Pages.PASSCODE_SCREEN]: undefined;
  [Pages.DEPENDENT_DETAILS_SCREEN]: undefined;
  [Pages.HOME_SCREEN]: undefined;
  [Pages.NO_NETWORK]: NavigatorScreenParams<{ fromOnboarding?: boolean }>;
  [Pages.PROCESS_ERROR]: IProcessErrorScreenProps;
  [Pages.MERCHANT_LIST]: { merchantCategory: IMerchantType };
  [Pages.LOAN_SIMULATION_SCREEN]: {
    isDoneScanning?: boolean;
    isDoneEnhancingPoor?: boolean;
    previousScreenName?: string;
  };
  [Pages.LOAN_VALIDATION_SCREEN]: { requestedAmount: string };
  [Pages.MERCHANT_DETAILS_SCREEN]: { orgDetails: MerchantBranchDto };
  [Modals.PIN_CODE_MODAL]: undefined;
  [Pages.NOTIFICATION_SCREEN]: undefined;
  [Pages.CHANGE_MOBILE_OR_EMAIL]: undefined;
  [Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN]: {
    isDelinquent: boolean;
    hasUpdatedAddress: boolean;
    userName: string;
  };
  [Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN]: undefined;
  [Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN]: undefined;
  [Pages.RESET_PASSWORD]: undefined;
  [Pages.CHANGE_PASSWORD_FORM_SCREEN]: undefined;
};

export type OnboardingFeedbackStackParamList = {
  [Pages.CONGRATS]: undefined;
  [Pages.LOAN_ONBOARDING_REQUEST_DETAILS]: {
    loan?: Loan;
  };
  [Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS]: undefined;
};

export type OnboardingStackParamList = {
  [Pages.SPLASH]: { fromReconnect?: boolean };
  [Pages.TIPS_SCREEN]: undefined;
  [Navigator.APP]: undefined;
};

export type UserProfileStackParamList = {
  [Pages.PROFILE_SCREEN]: undefined;
  [Pages.HOW_IT_WORKS]: undefined;
  [Pages.USER_PROFILE_DETAILS_SCREEN]: undefined;
  [Pages.SAVED_CARDS_SCREEN]: undefined;
  [Pages.BRANCH_LOCATOR_SCREEN]: undefined;
  [Pages.TERMS_CONDITIONS_SCREEN]: undefined;
  [Pages.UPLOADED_DOCUMENTS]: undefined;
  [Pages.EDIT_PASSWORD]: undefined;
  [Pages.FAQ_SCREEN]: undefined;
  [Pages.EDIT_MOBILE_OR_EMAIL]: {
    isMobileEdit: boolean;
  };
  [Pages.PAYMENT_METHODS]: undefined;
  [Pages.SAVED_CARDS_SCREEN]: undefined;
};

export type UserLoansStackParamList = {
  [Pages.LOANS_LIST]: undefined;
  [Pages.LOAN_DETAILS]: undefined;
  [Pages.LOAN_REQUEST_DETAILS]: { item: LoanRequest };

  [Pages.MY_LOANS]: undefined;
};

export type PaymentLoansStackParamList = {
  [Pages.MAKE_PAYMENT]: undefined;
  [Pages.ADVANCE_PAYMENT]: { paymentDetails: any };
  [Pages.SELECT_PAYMENT_CARD]: {
    enteredPaymentAmount: string;
  };
  [Pages.PAYMENT_PAGE]: {
    saveCard?: boolean;
    isTestPayment?: boolean;
    enteredPaymentAmount?: string;
  };
  [Pages.PAYMENT_CONFIRMATION]: {
    enteredPaymentAmount: string;
  };
  [Pages.CARD_VERIFICATION_PAGE]: {
    token: string;
    amount: number;
    loanId: number;
  };
};

export type LoanSimulatorStackParamList = {
  [Pages.NATIVE_LOAN_SIMULATION_SCREEN]: undefined;
};

export type UserProfileScreenProps<T extends keyof UserProfileStackParamList> =
  StackScreenProps<UserProfileStackParamList, T>;

export type UserLoansScreenProps<T extends keyof UserLoansStackParamList> =
  StackScreenProps<UserLoansStackParamList, T>;

export type PaymentScreenProps<T extends keyof PaymentLoansStackParamList> =
  StackScreenProps<PaymentLoansStackParamList, T>;

export type LoanSimulatorScreenProps<
  T extends keyof LoanSimulatorStackParamList,
> = StackScreenProps<LoanSimulatorStackParamList, T>;

export type AppParamList = UserLoansStackParamList &
  ApplicationStackParamList &
  OnboardingStackParamList &
  OnboardingFeedbackStackParamList &
  UserProfileStackParamList &
  LoanSimulatorStackParamList &
  PaymentLoansStackParamList;

export type AppScreenProps<T extends keyof AppParamList> = StackScreenProps<
  AppParamList,
  T
>;

export type ApplicationScreenProps<T extends keyof ApplicationStackParamList> =
  StackScreenProps<ApplicationStackParamList, T>;
