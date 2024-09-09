import { Modals, Navigator, Pages } from '@/enums/Pages';
import { LoanSchedule2 } from '@/store/localStore/loanStore/types';
import { LoanRequest } from '@/types/schemas/loan';
import { IMerchantType, MerchantBranchDto } from '@/types/schemas/merchant';
import { NavigatorScreenParams } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';

export type ApplicationStackParamList = {
  [Navigator.ONBOARDING]: NavigatorScreenParams<OnboardingStackParamList>;
  [Navigator.SIMULATOR]: NavigatorScreenParams<LoanSimulatorStackParamList>;
  [Navigator.PROFILE]: NavigatorScreenParams<UserProfileStackParamList>;
  [Navigator.LOANS]: NavigatorScreenParams<UserLoansStackParamList>;
  [Pages.SCANNER_SCREEN]: undefined;
  [Pages.LOADING]: undefined;
  [Pages.SEARCH_SCREEN]: undefined;
  [Pages.REGISTRATION_SCREEN]: undefined;
  [Pages.PASSCODE_SCREEN]: undefined;
  [Pages.DEPENDENT_DETAILS_SCREEN]: undefined;
  [Pages.HOME_SCREEN]: undefined;
  [Pages.MERCHANT_LIST]: { merchantCategory: IMerchantType };
  [Pages.USER_INFORMATION_SCREEN]: undefined;
  [Pages.LOAN_SIMULATION_SCREEN]: undefined;
  [Pages.LOAN_VALIDATION_SCREEN]: { requestedAmount: string };
  [Pages.MERCHANT_DETAILS_SCREEN]: { orgDetails: MerchantBranchDto };
  [Modals.OTP_MODAL]: undefined;
  [Modals.PIN_CODE_MODAL]: undefined;
  [Pages.NOTIFICATION_SCREEN]: undefined;
  [Pages.VERIFY_MOBILE_OR_EMAIL]: {
    mobileNumber?: string;
    email?: string;
    isMobileEdit: boolean;
  };
};
export type OnboardingStackParamList = {
  [Pages.WELCOME_SCREEN]: undefined;
  [Pages.TIPS_SCREEN]: undefined;
};
export type UserProfileStackParamList = {
  [Pages.PROFILE_SCREEN]: undefined;
  [Pages.HOW_IT_WORKS]: undefined;
  [Pages.USER_PROFILE_DETAILS_SCREEN]: undefined;
  [Pages.PAYMENT_CARDS_SCREEN]: undefined;
  [Pages.BRANCH_LOCATOR_SCREEN]: undefined;
  [Pages.PAYMENT_METHODS]: undefined;
  [Pages.TERMS_CONDITIONS_SCREEN]: undefined;
  [Pages.MANAGE_SAVED_CARDS]: undefined;
  [Pages.UPLOADED_DOCUMENTS]: undefined;
  [Pages.EDIT_PASSWORD]: undefined;
  [Pages.FAQ_SCREEN]: undefined;
  [Pages.EDIT_MOBILE_OR_EMAIL]: {
    isMobileEdit: boolean;
  };
};
export type UserLoansStackParamList = {
  [Pages.LOANS_LIST]: undefined;
  [Pages.LOAN_DETAILS]: undefined;
  [Pages.LOAN_REQUEST_DETAILS]: { item: LoanRequest };
  [Pages.MAKE_PAYMENT]: {
    loanId: number;
    installmentsToBePaid: LoanSchedule2[];
  };
  [Pages.ADVANCE_PAYMENT]: { paymentDetails: any };
  [Pages.SELECT_PAYMENT_CARD]: {
    loanId: number;
    totalAmount: number;
    installmentsToBePaid: LoanSchedule2[];
  };
  [Pages.PAYMENT_PAGE]: undefined;
  [Pages.PAYMENT_CONFIRMATION]: {
    loanId: number;
    paidInstallments: LoanSchedule2[];
    totalAmount: number;
  };
  [Pages.MY_LOANS]: undefined;
};

export type LoanSimulatorStackParamList = {
  [Pages.NATIVE_LOAN_SIMULATION_SCREEN]: undefined;
};
export type UserProfileScreenProps<T extends keyof UserProfileStackParamList> =
  StackScreenProps<UserProfileStackParamList, T>;

export type UserLoansScreenProps<T extends keyof UserLoansStackParamList> =
  StackScreenProps<UserLoansStackParamList, T>;

export type LoanSimulatorScreenProps<
  T extends keyof LoanSimulatorStackParamList,
> = StackScreenProps<LoanSimulatorStackParamList, T>;
export type AppParamList = UserLoansStackParamList &
  ApplicationStackParamList &
  OnboardingStackParamList &
  UserProfileStackParamList &
  LoanSimulatorStackParamList;
export type AppScreenProps<T extends keyof AppParamList> = StackScreenProps<
  AppParamList,
  T
>;
export type ApplicationScreenProps<T extends keyof ApplicationStackParamList> =
  StackScreenProps<ApplicationStackParamList, T>;
