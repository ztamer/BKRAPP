import { FEEDBACK_KEY_IN_STORE } from './constant';

export const isFeedbackSuccess = (state: any) => {
  return state[FEEDBACK_KEY_IN_STORE]?.isSuccess;
};
export const isSubmittingFeedback = (state: any) => {
  return state[FEEDBACK_KEY_IN_STORE]?.loading;
};
