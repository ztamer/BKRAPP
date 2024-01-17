import { ONBOARDING_PROCESS_KEY_IN_STORE } from './constant';

export const getOnboardingProcessSelector = (state: any) =>
  state[ONBOARDING_PROCESS_KEY_IN_STORE]?.loading;
export const getOnboardingProcessSuccessSelector = (state: any) =>
  state[ONBOARDING_PROCESS_KEY_IN_STORE]?.answer;
export const getOnboardingProcessFailureSelector = (state: any) =>
  state[ONBOARDING_PROCESS_KEY_IN_STORE]?.error;
