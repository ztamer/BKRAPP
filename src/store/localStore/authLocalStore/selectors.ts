import { AUTH_LOCAL_KEY_IN_STORE } from './constant';

export const getResetPassResponse = (state: any) => {
  return state[AUTH_LOCAL_KEY_IN_STORE]?.resetPasswordResponse;
};

export const getResumeResetPassResponse = (state: any) => {
  return state[AUTH_LOCAL_KEY_IN_STORE]?.resumeResetPasswordResponse;
};

export const getAuthLocalError = (state: any) => {
  return state[AUTH_LOCAL_KEY_IN_STORE]?.error;
};

export const getAuthLocalLoading = (state: any) => {
  return state[AUTH_LOCAL_KEY_IN_STORE]?.loading;
};

export const getLocalFingerPrintChallenge = (state: any) => {
  return state[AUTH_LOCAL_KEY_IN_STORE]?.fingerPrintChallengeLocal;
};
