import produce from 'immer';
import { AnyAction } from 'redux';
import {
  ONBOARDING_PROCESS,
  ONBOARDING_PROCESS_FAILURE,
  ONBOARDING_PROCESS_SUCCESS,
} from './constant';

const initialState = {
  loading: false,
  answer: null,
  error: null,
};

export const OnboardingProcessReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (draft = initialState, action: AnyAction) => {
    const onboardingDraft = draft;
    switch (action.type) {
      case ONBOARDING_PROCESS:
        onboardingDraft.loading = true;
        break;
      case ONBOARDING_PROCESS_SUCCESS:
        onboardingDraft.loading = false;
        onboardingDraft.answer = action.payload;
        break;
      case ONBOARDING_PROCESS_FAILURE:
        onboardingDraft.loading = false;
        onboardingDraft.error = action.payload;
        break;
      default:
        return draft;
    }
    return onboardingDraft;
  },
);
