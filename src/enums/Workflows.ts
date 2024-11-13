import { StepsProp } from '@/components/molecules/Stepper';
import { Dispatch, SetStateAction } from 'react';

export enum Workflows {
  // For QA keep it as V3
  FAB_ONBOARDING_WORKFLOW = 'FABFINANCEREQUESTV7',
}
export enum OnboardingForms {
  VALIFY_FORM = 'VALIFY_FORM',
  FINISH = 'FINISH',
  LOAN_SIMULATION_FORM = 'LOAN_SIMULATION_FORM',
  CUSTOMER_ADDITIONAL_DETAILS_FORM = 'CUSTOMER_ADDITIONAL_DETAILS_FORM',
  REGISTRATION_FORM = 'REGISTRATION_FORM',
  LOAN_ENHANCEMENT_DOCUMENTS = 'LOAN_ENHANCEMENT_DOCUMENTS',
  APPLICANT_DETAILS_V0 = 'APPLICANT_DETAILS_V0',
  CONGRATULATION_SCREEN_MOBILE = 'CONGRATULATION_SCREEN_MOBILE',
  PAYMENT_PLAN = 'PAYMENT_PLAN',
  ENHANCE_LOAN = 'ENHANCE_LOAN',
  CUSTOMER_POOR_ISCORE_UPLOAD_DOCS = 'CUSTOMER_POOR_ISCORE_UPLOAD_DOCS',
  POOR_UPLOAD_DOC = 'POOR_UPLOAD_DOC',
}

export const OnboardingFormTitles: Record<OnboardingForms, string> = {
  [OnboardingForms.VALIFY_FORM]: 'Loan request',
  [OnboardingForms.FINISH]: 'Finish',
  [OnboardingForms.LOAN_SIMULATION_FORM]: 'Calculator',
  [OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM]: 'Loan request',
  [OnboardingForms.REGISTRATION_FORM]: 'Create an account',
  [OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS]: 'Loan Enhancement Documents',
  [OnboardingForms.APPLICANT_DETAILS_V0]: 'Loan request',
  [OnboardingForms.CONGRATULATION_SCREEN_MOBILE]: '',
  [OnboardingForms.PAYMENT_PLAN]: 'Select payment plan',
  [OnboardingForms.ENHANCE_LOAN]: 'Enhance loan',
  [OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS]: 'Supporting documents',
  [OnboardingForms.POOR_UPLOAD_DOC]: '',
};

export const stepperMappings: {
  [key: string]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) => void;
} = {
  [OnboardingForms.VALIFY_FORM]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'current' },
      { label: 'Personal info', status: 'future' },
      { label: 'Applicant info', status: 'future' },
    ]),
  [OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'current' },
      { label: 'Applicant info', status: 'future' },
    ]),
  [OnboardingForms.APPLICANT_DETAILS_V0]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'done' },
      { label: 'Applicant info', status: 'current' },
    ]),
  [OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'done' },
      { label: 'Applicant info', status: 'done' },
    ]),
};

export const defaultStepper = (
  setStepper: Dispatch<SetStateAction<StepsProp | null>>,
) =>
  setStepper([
    { label: 'National ID', status: 'done' },
    { label: 'Personal info', status: 'current' },
    { label: 'Applicant info', status: 'future' },
  ]);

export const identityScannerStepper: StepsProp = [
  { label: 'National ID', status: 'current' },
  { label: 'Personal info', status: 'future' },
  { label: 'Applicant info', status: 'future' },
];
