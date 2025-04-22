import {
  AUTH_LOGIN_REQUEST,
  AUTH_LOGOUT_REQUEST,
  AUTH_LOGIN_SET_USER,
  AUTH_CLEAR_SESSION,
  AUTH_LOGIN_ERROR,
  AUTH_CONFIRM_PASSWORD,
  AUTH_CONFIRM_PASSWORD_FAILURE,
  AUTH_CONFIRM_PASSWORD_SUCCESS,
  CLEAR_CONFIRM_PASSWORD,
  AUTH_UPDATE_PASSWORD,
  AUTH_UPDATE_PASSWORD_SUCCESS,
  AUTH_UPDATE_PASSWORD_FAILURE,
  AUTH_FORGOT_PASSWORD,
  AUTH_FORGOT_PASSWORD_SUCCESS,
  AUTH_FORGOT_PASSWORD_FAILURE,
  AUTH_START_KEYCLOAK_LOGIN,
  AUTH_START_KEYCLOAK_LOGIN_SUCCESS,
  AUTH_START_KEYCLOAK_LOGIN_FAILURE,
  AUTH_DEMO_SET_USER,
  AUTH_LOGOUT_DEMO,
  GET_CHALLENGE_INFO,
  GET_CHALLENGE_INFO_SUCCESS,
  GET_CHALLENGE_INFO_FAILURE,
  WHO_AMI,
  WHO_AMI_SUCCESS,
  WHO_AMI_ERROR,
  AUTH_START_FINGER_PRINT_LOGIN,
  AUTH_START_FINGER_PRINT_LOGIN_SUCCESS,
  AUTH_START_FINGER_PRINT_LOGIN_FAILURE,
  CLEAR_AUTH_START_FINGER_PRINT_LOGIN,
  RESET_PASSWORD,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_FAILURE,
  CLEAR_RESET_PASSWORD,
  START_SIGNUP,
  START_SIGNUP_SUCCESS,
  START_SIGNUP_FAILURE,
  CLEAN_START_SIGNUP,
  AUTH_LOGOUT_SUCCESS,
  AUTH_LOGOUT_FAILURE,
  CLEAR_AUTH_LOGOUT,
  CLEAR_AUTH_KEYCLOAK_LOGIN,
} from './constants';
import {
  AuthErrorPayload,
  PasswordPayload,
  ForgotPasswordPayload,
  User,
  KeycloackUser,
} from './types';

export const authLoginRequestAction = (payload: any) => ({
  type: AUTH_LOGIN_REQUEST,
  payload,
});

export const authLoginSetUserAction = (payload: User | KeycloackUser) => {
  return {
    type: AUTH_LOGIN_SET_USER,
    payload,
  };
};
export const authLoginErrorAction = (payload: AuthErrorPayload) => {
  return {
    type: AUTH_LOGIN_ERROR,
    payload,
  };
};

export const authLogoutRequestAction = () => ({ type: AUTH_LOGOUT_REQUEST });
export const authLogoutSuccess = (payload: any) => {
  return { type: AUTH_LOGOUT_SUCCESS, payload };
};
export const authLogoutFailure = (payload: any) => {
  return { type: AUTH_LOGOUT_FAILURE, payload };
};
export const clearAuthLogoutAction = () => ({ type: CLEAR_AUTH_LOGOUT });

export const authClearSessionAction = () => ({ type: AUTH_CLEAR_SESSION });
export const confirmPassword = (payload: PasswordPayload) => {
  return {
    type: AUTH_CONFIRM_PASSWORD,
    payload,
  };
};
export const confirmPasswordSuccess = (payload: any) => {
  return {
    type: AUTH_CONFIRM_PASSWORD_SUCCESS,
    payload,
  };
};
export const confirmPasswordFailure = (payload: any) => {
  return {
    type: AUTH_CONFIRM_PASSWORD_FAILURE,
    payload,
  };
};

export const clearConfirmPassword = (payload: any) => {
  return {
    type: CLEAR_CONFIRM_PASSWORD,
    payload,
  };
};

export const updatePassword = (payload: PasswordPayload) => {
  return {
    type: AUTH_UPDATE_PASSWORD,
    payload,
  };
};
export const updatePasswordSuccess = (payload: any) => {
  return {
    type: AUTH_UPDATE_PASSWORD_SUCCESS,
    payload,
  };
};
export const updatePasswordFailure = (payload: any) => {
  return {
    type: AUTH_UPDATE_PASSWORD_FAILURE,
    payload,
  };
};
export const forgotPassword = (payload: ForgotPasswordPayload) => {
  return {
    type: AUTH_FORGOT_PASSWORD,
    payload,
  };
};
export const forgotPasswordSuccess = (payload: any) => {
  return {
    type: AUTH_FORGOT_PASSWORD_SUCCESS,
    payload,
  };
};
export const forgotPasswordFailure = (payload: any) => {
  return {
    type: AUTH_FORGOT_PASSWORD_FAILURE,
    payload,
  };
};

export const startKeycloakLogin = (payload?: any) => ({
  type: AUTH_START_KEYCLOAK_LOGIN,
  payload,
});
export const startKeycloakLoginSuccess = (payload: any) => {
  return {
    type: AUTH_START_KEYCLOAK_LOGIN_SUCCESS,
    payload,
  };
};
export const startKeycloakLoginFailure = (payload: any) => {
  return {
    type: AUTH_START_KEYCLOAK_LOGIN_FAILURE,
    payload,
  };
};

export const authDemoSetUserAction = (payload: any) => {
  return {
    type: AUTH_DEMO_SET_USER,
    payload,
  };
};

export const authLogoutDemoAction = () => ({
  type: AUTH_LOGOUT_DEMO,
});

export const getChallengeInfoAction = (payload: any) => {
  return {
    type: GET_CHALLENGE_INFO,
    payload,
  };
};
export const getChallengeInfoSuccessAction = (payload: any) => {
  return {
    type: GET_CHALLENGE_INFO_SUCCESS,
    payload,
  };
};
export const getChallengeInfoFailureAction = (payload: any) => {
  return {
    type: GET_CHALLENGE_INFO_FAILURE,
    payload,
  };
};

export const whoAmiAction = (payload?: any) => {
  return {
    type: WHO_AMI,
    payload,
  };
};
export const whoAmiSuccessAction = (payload: any) => {
  return {
    type: WHO_AMI_SUCCESS,
    payload,
  };
};
export const whoAmiErrorAction = (payload: any) => {
  return {
    type: WHO_AMI_ERROR,
    payload,
  };
};

export const startFingerPrintLogin = (payload?: any) => ({
  type: AUTH_START_FINGER_PRINT_LOGIN,
  payload,
});
export const startFingerPrintLoginSuccess = (payload: any) => {
  return {
    type: AUTH_START_FINGER_PRINT_LOGIN_SUCCESS,
    payload,
  };
};
export const startFingerPrintLoginFailure = (payload: any) => {
  return {
    type: AUTH_START_FINGER_PRINT_LOGIN_FAILURE,
    payload,
  };
};
export const clearStartFingerPrintLogin = () => {
  return {
    type: CLEAR_AUTH_START_FINGER_PRINT_LOGIN,
  };
};

export const resetPassword = (payload: any) => {
  return {
    type: RESET_PASSWORD,
    payload,
  };
};

export const resetPasswordSuccess = (payload: any) => {
  return {
    type: RESET_PASSWORD_SUCCESS,
    payload,
  };
};

export const resetPasswordFailure = (payload: any) => {
  return {
    type: RESET_PASSWORD_FAILURE,
    payload,
  };
};

export const clearResetPassword = () => {
  return {
    type: CLEAR_RESET_PASSWORD,
  };
};

export const startSignup = (payload: any) => {
  return {
    type: START_SIGNUP,
    payload,
  };
};
export const startSignupSuccess = (payload: any) => {
  return {
    type: START_SIGNUP_SUCCESS,
    payload,
  };
};
export const startSignupFailure = (payload: any) => {
  return {
    type: START_SIGNUP_FAILURE,
    payload,
  };
};

export const clearStartSignup = () => {
  return {
    type: CLEAN_START_SIGNUP,
  };
};

export const clearKeycloakLogin = () => {
  return {
    type: CLEAR_AUTH_KEYCLOAK_LOGIN,
  };
};
