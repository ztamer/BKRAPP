/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { AnyAction } from 'redux';
import { getContext, put, takeLatest } from 'redux-saga/effects';
import { LoggerService } from '@platform/rise-frontend-core';
import {
  authLoginSetUserAction,
  authLoginErrorAction,
  confirmPasswordSuccess,
  confirmPasswordFailure,
  updatePasswordSuccess,
  updatePasswordFailure,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  startKeycloakLoginSuccess,
  startKeycloakLoginFailure,
  startFingerPrintLoginFailure,
  resetPasswordFailure,
  resetPasswordSuccess,
  startSignupSuccess,
  startSignupFailure,
  authLogoutSuccess,
  authLogoutFailure,
  authClearSessionAction,
} from './actions';
import {
  AUTH_LOGIN_REQUEST,
  AUTH_LOGOUT_REQUEST,
  AUTH_CLEAR_SESSION,
  AUTH_CONFIRM_PASSWORD,
  AUTH_UPDATE_PASSWORD,
  AUTH_FORGOT_PASSWORD,
  AUTH_START_KEYCLOAK_LOGIN,
  GET_CHALLENGE_INFO,
  WHO_AMI,
  AUTH_START_FINGER_PRINT_LOGIN,
  RESET_PASSWORD,
  START_SIGNUP,
} from './constants';
import { AuthService } from './service';

export function* login(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const userProfile = yield authService.login(action.payload);
    applicationContext.setIsLoggedIn(true);
    yield put(authLoginSetUserAction(userProfile));
  } catch (e) {
    LoggerService.error('AUTH::LOGIN', e);
    yield put(authLoginErrorAction(e));
  }
}

export function* logout(): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const response = yield authService.logout();
    yield put(authClearSessionAction());
    yield put(authLogoutSuccess(response));
  } catch (e) {
    LoggerService.log('AUTH::SAGA::LOGOUT', e);
    yield put(authLogoutFailure(e));
  }
}

export function* clearToken(): Generator<any, any, any> {
  const applicationContext = yield getContext('applicationContext');
  yield applicationContext.clearAuthToken();
}
export function* confirmPassword(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const confirm = yield authService.confirmPassword(action.payload);
    yield put(confirmPasswordSuccess(confirm));
  } catch (e) {
    yield put(confirmPasswordFailure(e));
  }
}
export function* updatePassword(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const update = yield authService.updatePassword(action.payload);
    yield put(updatePasswordSuccess(update));
  } catch (e) {
    yield put(updatePasswordFailure(e));
  }
}
export function* forgotPassword(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const forgot = yield authService.forgotPassword(action.payload);
    yield put(forgotPasswordSuccess(forgot));
  } catch (e) {
    yield put(forgotPasswordFailure(e));
  }
}

export function* startKeycloakLogin(): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const keycloakProcessData = yield authService.startKeycloakLogin();
    yield put(startKeycloakLoginSuccess(keycloakProcessData));
  } catch (e) {
    LoggerService.log('AUTH::SAGA::KEYCLOAK ERROR', e);
    yield put(startKeycloakLoginFailure(e));
  }
}

export function* getChallengeInfo(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const challengeInfoData = yield authService.getChallengeInfo(
      action.payload,
    );
    applicationContext.setIsLoggedIn(true);
    yield put(authLoginSetUserAction(challengeInfoData));
  } catch (e) {
    LoggerService.error('getChallengeInfo error :::', e);
    yield put(authLoginErrorAction(e));
  }
}

export function* whoAmi(action?: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const whoAmiResult = yield authService.whoAmi(action?.payload);
    applicationContext.setIsLoggedIn(true);
    yield put(authLoginSetUserAction(whoAmiResult));
  } catch (e) {
    LoggerService.error('whoAmi error :::', e);
    yield put(authLoginErrorAction(e));
  }
}

/**
 *
 * FINGRE PRINT PROCESS (START / ENROLL / CONTINUE)
 *
 */
export function* startFingerPrintLogin(
  action: AnyAction,
): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const fingerPrintProcessData = yield authService.startFingerPrintLogin(
      action.payload,
    );
    applicationContext.setIsLoggedIn(true);
    yield put(authLoginSetUserAction(fingerPrintProcessData));
  } catch (e) {
    LoggerService.log('AUTH::SAGA::FINGER PRINT LOGIN PROCESS ERROR', e);
    yield put(startFingerPrintLoginFailure(e));
  }
}

export function* resetPassword(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const resetPasswordResult = yield authService.resetPassword(action.payload);
    yield put(resetPasswordSuccess(resetPasswordResult));
  } catch (e) {
    LoggerService.log('AUTH::SAGA::RESET PASSWORD ERROR', e);
    yield put(resetPasswordFailure(e));
  }
}

export function* startSignup(action: AnyAction): Generator<any, any, any> {
  try {
    const applicationContext = yield getContext('applicationContext');
    const authService = new AuthService(applicationContext);
    const confirm = yield authService.startSignup(action?.payload);
    yield put(startSignupSuccess(confirm));
  } catch (e) {
    yield put(startSignupFailure(e));
  }
}

export function* authSagas() {
  yield takeLatest(AUTH_LOGIN_REQUEST, login);
  yield takeLatest(AUTH_LOGOUT_REQUEST, logout);
  yield takeLatest(AUTH_CLEAR_SESSION, clearToken);
  yield takeLatest(AUTH_CONFIRM_PASSWORD, confirmPassword);
  yield takeLatest(AUTH_UPDATE_PASSWORD, updatePassword);
  yield takeLatest(AUTH_FORGOT_PASSWORD, forgotPassword);
  yield takeLatest(AUTH_START_KEYCLOAK_LOGIN, startKeycloakLogin);
  yield takeLatest(GET_CHALLENGE_INFO, getChallengeInfo);
  yield takeLatest(WHO_AMI, whoAmi);
  yield takeLatest(AUTH_START_FINGER_PRINT_LOGIN, startFingerPrintLogin);
  yield takeLatest(RESET_PASSWORD, resetPassword);
  yield takeLatest(START_SIGNUP, startSignup);
}
