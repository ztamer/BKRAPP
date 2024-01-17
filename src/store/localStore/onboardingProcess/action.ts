import {
  ONBOARDING_PROCESS,
  ONBOARDING_PROCESS_SUCCESS,
  ONBOARDING_PROCESS_FAILURE,
} from './constant';

export const onboardingProcessAction = () => ({
  type: ONBOARDING_PROCESS,
});
export const onboardingProcessFailureAction = (error: any) => ({
  type: ONBOARDING_PROCESS_FAILURE,
  payload: error,
});
export const onboardingProcessSuccessAction = (results: any) => ({
  type: ONBOARDING_PROCESS_SUCCESS,
  payload: results,
});
