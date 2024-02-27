import { Modals, Navigator, Pages } from '@/enums/Pages';
import type { StackScreenProps } from '@react-navigation/stack';
import { AcademicLevel, UniversityDataItem } from '@/types/schemas/merchant';
import { NavigatorScreenParams } from '@react-navigation/native';

export type ApplicationStackParamList = {
  [Navigator.ONBOARDING]: NavigatorScreenParams<OnboardingStackParamList>;
  [Navigator.SIMULATOR]: NavigatorScreenParams<LoanSimulatorStackParamList>;
  [Pages.SCANNER_SCREEN]: undefined;
  [Pages.SEARCH_SCREEN]: undefined;
  [Pages.STARTUP_SCREEN]: undefined;
  [Pages.LOGIN_SCREEN]: undefined;
  [Pages.REGISTRATION_SCREEN]: undefined;
  [Pages.PASSCODE_SCREEN]: undefined;
  [Pages.DEPENDENT_DETAILS_SCREEN]: undefined;
  [Pages.HOME_SCREEN]: undefined;
  [Pages.LOANS_LIST]: undefined;
  [Pages.MERCHANT_LIST]: undefined;
  [Pages.UNDER_CONSTRUCTION]: undefined;
  [Pages.LOAN_DETAILS]: { itemId: any };
  [Pages.VALIFY_RECAP_INFORMATION_SCREEN]: undefined;
  [Pages.LOAN_SIMULATION_SCREEN]: { academicLevel: AcademicLevel };
  [Pages.LOAN_VALIDATION_SCREEN]: { requestedAmount: string };
  [Pages.ORGANIZATION_DETAILS_SCREEN]: { orgDetails: UniversityDataItem };
  [Modals.OTP_MODAL]: undefined;
  [Modals.PIN_CODE_MODAL]: undefined;
};
export type OnboardingStackParamList = {
  [Pages.WELCOME_SCREEN]: undefined;
  [Pages.TIPS_SCREEN]: undefined;
};
export type LoanSimulatorStackParamList = {
  [Pages.NATIVE_LOAN_SIMULATION_SCREEN]: undefined;
};
export type LoanScreenProps<T extends keyof LoanSimulatorStackParamList> =
  StackScreenProps<LoanSimulatorStackParamList, T>;

export type ApplicationScreenProps<T extends keyof ApplicationStackParamList> =
  StackScreenProps<ApplicationStackParamList, T>;
