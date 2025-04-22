import produce from 'immer';
import { AnyAction } from 'redux';
import {
  AUTH_LOGIN_SET_USER,
  AUTH_CLEAR_SESSION,
  AUTH_LOGIN_REQUEST,
  AUTH_LOGIN_ERROR,
  AUTH_CONFIRM_PASSWORD_SUCCESS,
  AUTH_UPDATE_PASSWORD_SUCCESS,
  AUTH_FORGOT_PASSWORD_SUCCESS,
  AUTH_CONFIRM_PASSWORD_FAILURE,
  AUTH_UPDATE_PASSWORD_FAILURE,
  AUTH_FORGOT_PASSWORD_FAILURE,
  AUTH_CONFIRM_PASSWORD,
  AUTH_UPDATE_PASSWORD,
  AUTH_FORGOT_PASSWORD,
  AUTH_START_KEYCLOAK_LOGIN,
  AUTH_START_KEYCLOAK_LOGIN_SUCCESS,
  AUTH_START_KEYCLOAK_LOGIN_FAILURE,
  AUTH_DEMO_SET_USER,
  AUTH_LOGOUT_DEMO,
  AUTH_START_FINGER_PRINT_LOGIN,
  AUTH_START_FINGER_PRINT_LOGIN_FAILURE,
  AUTH_START_FINGER_PRINT_LOGIN_SUCCESS,
  CLEAR_AUTH_START_FINGER_PRINT_LOGIN,
  RESET_PASSWORD,
  RESET_PASSWORD_FAILURE,
  RESET_PASSWORD_SUCCESS,
  CLEAR_RESET_PASSWORD,
  START_SIGNUP,
  START_SIGNUP_SUCCESS,
  START_SIGNUP_FAILURE,
  CLEAN_START_SIGNUP,
  AUTH_LOGOUT_REQUEST,
  AUTH_LOGOUT_SUCCESS,
  AUTH_LOGOUT_FAILURE,
  CLEAR_AUTH_LOGOUT,
  CLEAR_AUTH_KEYCLOAK_LOGIN,
} from './constants';
import { AuthState } from './types';

export const initialState: AuthState = {
  currentUser: null,
  isLoggedIn: false,
  isLoading: false,
  confirmPassword: null,
  updatePassword: null,
  updatePasswordFailure: null,
  forgotPassword: null,
  keycloakProcess: null,
  error: null,
  fingerPrintProcess: null,
  resetPassword: null,
  startSignup: null,
  logoutUrl: null,
};

export const authReducer = produce(
  (draft = initialState, action: AnyAction = { type: '' }) => {
    switch (action.type) {
      case AUTH_CONFIRM_PASSWORD:
      case AUTH_UPDATE_PASSWORD:
      case AUTH_FORGOT_PASSWORD:
      case AUTH_LOGIN_REQUEST:
      case AUTH_START_KEYCLOAK_LOGIN:
      case AUTH_START_FINGER_PRINT_LOGIN:
      case START_SIGNUP:
      case AUTH_LOGOUT_REQUEST:
        return {
          ...draft,
          isLoading: true,
          error: null,
        };
      case AUTH_CONFIRM_PASSWORD_FAILURE:
      case AUTH_FORGOT_PASSWORD_FAILURE:
      case AUTH_LOGIN_ERROR:
      case AUTH_START_KEYCLOAK_LOGIN_FAILURE:
      case AUTH_START_FINGER_PRINT_LOGIN_FAILURE:
      case RESET_PASSWORD_FAILURE:
      case START_SIGNUP_FAILURE:
        return {
          ...draft,
          isLoading: false,
          error: action.payload,
        };
      case AUTH_UPDATE_PASSWORD_FAILURE:
        return {
          ...draft,
          updatePasswordFailure: action.payload,
          isLoading: false,
        };
      case AUTH_DEMO_SET_USER:
      case AUTH_LOGIN_SET_USER:
        return {
          ...draft,
          isLoading: false,
          isLoggedIn: true,
          currentUser: action.payload.body
            ? action.payload.body
            : action.payload,
        };
      case RESET_PASSWORD:
        return {
          ...draft,
          resetPassword: null,
          error: null,
        };
      case AUTH_CLEAR_SESSION:
        return initialState;
      case AUTH_CONFIRM_PASSWORD_SUCCESS:
        return {
          ...draft,
          confirmPassword: action.payload,
          isLoading: false,
        };
      case AUTH_UPDATE_PASSWORD_SUCCESS:
        return {
          ...draft,
          updatePassword: action.payload,
          isLoading: false,
        };
      case AUTH_FORGOT_PASSWORD_SUCCESS:
        return {
          ...draft,
          forgotPassword: action.payload,
          isLoading: false,
        };
      case AUTH_START_KEYCLOAK_LOGIN_SUCCESS:
        return {
          ...draft,
          keycloakProcess: action.payload,
          isLoading: false,
        };
      case AUTH_START_FINGER_PRINT_LOGIN_SUCCESS:
        return {
          ...draft,
          fingerPrintProcess: action.payload,
          isLoading: false,
        };
      case RESET_PASSWORD_SUCCESS:
        return {
          ...draft,
          isLoding: false,
          resetPassword: action.payload,
        };
      case AUTH_LOGOUT_DEMO:
        return {
          ...draft,
          isLoading: false,
          isLoggedIn: false,
        };
      case CLEAR_AUTH_START_FINGER_PRINT_LOGIN:
        return {
          ...draft,
          fingerPrintProcess: false,
          isLoading: false,
        };
      case CLEAR_RESET_PASSWORD:
        return {
          ...draft,
          resetPassword: null,
        };
      case START_SIGNUP_SUCCESS:
        return {
          ...draft,
          startSignup: action.payload,
          isLoading: false,
        };
      case CLEAN_START_SIGNUP:
        return {
          ...draft,
          startSignup: null,
        };
      case AUTH_LOGOUT_SUCCESS:
        return {
          ...draft,
          isLoading: false,
          logoutUrl: action.payload,
        };
      case AUTH_LOGOUT_FAILURE:
        return {
          ...draft,
          isLoading: false,
          error: action.payload,
        };
      case CLEAR_AUTH_LOGOUT:
        return {
          ...draft,
          logoutUrl: null,
        };
      case CLEAR_AUTH_KEYCLOAK_LOGIN:
        return {
          ...draft,
          keycloakProcess: null,
          isLoading: false,
        };
      default:
        return { ...draft };
    }
  },
);
