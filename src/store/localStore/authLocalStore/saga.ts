import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  RESET_PASSWORD_REQUEST,
  RESUME_PASSWORD_RESET_REQUEST,
} from './constant';
import { AuthLocalServices } from './service';
import { ResetPasswordPayload, ResumeResetPassPayload } from './types';
import {
  resetPasswordError,
  resetPasswordSuccess,
  resumeResetPasswordError,
  resumeResetPasswordSuccess,
} from './action';

function* resetPassword(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const authLocalService = new AuthLocalServices(
      globalApplicationContext as IApplicationContext,
    );
    const resetPasswordResonse: Response =
      yield authLocalService.startResetPassword(
        data.payload as ResetPasswordPayload,
      );
    yield put(resetPasswordSuccess(resetPasswordResonse));
  } catch (e) {
    yield put(resetPasswordError(e));
    LoggerService.error(e);
  }
}

function* resumeResetPassword(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const authLocalService = new AuthLocalServices(
      globalApplicationContext as IApplicationContext,
    );
    const resumeResetPasswordResponse: Response =
      yield authLocalService.resumeResetPassword(
        data.payload as ResumeResetPassPayload,
      );

    yield put(resumeResetPasswordSuccess(resumeResetPasswordResponse));
  } catch (e) {
    yield put(resumeResetPasswordError(e));
    LoggerService.error(e);
  }
}

export function* AuthLocalSagas() {
  yield takeEvery(RESET_PASSWORD_REQUEST, resetPassword);
  yield takeEvery(RESUME_PASSWORD_RESET_REQUEST, resumeResetPassword);
}
