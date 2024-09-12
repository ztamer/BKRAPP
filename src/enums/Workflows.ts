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
  APPLICANT_DETAILS = 'APPLICANT_DETAILS',
  LOAN_ENHANCEMENT_DOCUMENTS = 'LOAN_ENHANCEMENT_DOCUMENTS',
  APPLICANT_DETAILS_V0 = 'APPLICANT_DETAILS_V0',
  CONGRATULATION_SCREEN_MOBILE = 'CONGRATULATION_SCREEN_MOBILE',
  PAYMENT_PLAN = 'PAYMENT_PLAN',
  EDIT_PAYMENT_PLAN = 'EDIT_PAYMENT_PLAN',
  ENHANCE_LOAN = 'ENHANCE_LOAN',
}

export const OnboardingFormTitles: Record<OnboardingForms, string> = {
  [OnboardingForms.VALIFY_FORM]: 'Loan request',
  [OnboardingForms.FINISH]: 'Finish',
  [OnboardingForms.LOAN_SIMULATION_FORM]: 'Calculator',
  [OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM]: 'Loan request',
  [OnboardingForms.REGISTRATION_FORM]: 'Create an account',
  [OnboardingForms.APPLICANT_DETAILS]: 'Loan request',
  [OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS]: 'Loan Enhancement Documents',
  [OnboardingForms.APPLICANT_DETAILS_V0]: 'Loan request',
  [OnboardingForms.CONGRATULATION_SCREEN_MOBILE]: '',
  [OnboardingForms.PAYMENT_PLAN]: '',
  [OnboardingForms.EDIT_PAYMENT_PLAN]: '',
  [OnboardingForms.ENHANCE_LOAN]: '',
};
