import { AUTH_KEY_IN_STORE } from './constants';

export const getAuthUserSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.currentUser;

export const getIsLoggedInSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.isLoggedIn;

export const getAuthLoadingSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.isLoading;

export const getUpdatePasswordSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.updatePassword;

export const getUpdatePasswordFailureSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.updatePasswordFailure;

export const getForgotPasswordSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.forgotPassword;

export const getKeycloakProcessSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.keycloakProcess;

export const getAuthErrorSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.error;

export const getFingerPrintProcessSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.fingerPrintProcess;

export const getFingerPrintEnrollSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.startFingerPrintEnroll;

export const getValidateFingerPrintEnrollSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.validateFingerPrintEnroll;

export const getResetPasswordSelector = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.resetPassword;

export const getStartSignup = (state: any) =>
  state[AUTH_KEY_IN_STORE]?.startSignup;

export const getLogoutUrl = (state: any) => state[AUTH_KEY_IN_STORE]?.logoutUrl;
