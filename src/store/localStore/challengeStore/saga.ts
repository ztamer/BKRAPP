import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  biometricEnrollValidationAction,
  errorBiometricEnrollStartAction,
  errorBiometricEnrollValidationAction,
  errorValidateBiometricAction,
  successBiometricEnrollStartAction,
  successBiometricEnrollValidationAction,
  successValidateBiometricAction,
} from '@/store/localStore/challengeStore/action';
import {
  START_BIOMETRIC_PROCESS,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_PROCESS,
} from '@/store/localStore/challengeStore/constant';
import { ChallengeServices } from '@/store/localStore/challengeStore/service';

function* validateWithBiometric(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const challengeServices = new ChallengeServices(
      globalApplicationContext as IApplicationContext,
    );
    const validationResponse = yield challengeServices.biometricValidation(
      data.payload,
    );
    yield put(successValidateBiometricAction(validationResponse));
  } catch (e) {
    yield put(errorValidateBiometricAction(e));
    LoggerService.error(e);
  }
}
function* validateBiometricProcess(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const challengeServices = new ChallengeServices(
      globalApplicationContext as IApplicationContext,
    );
    const validationResponse =
      yield challengeServices.biometricEnrollValidation(data.payload);
    yield put(successBiometricEnrollValidationAction(validationResponse));
  } catch (e) {
    yield put(errorBiometricEnrollValidationAction(e));
    LoggerService.error(e);
  }
}
function* startBiometricProcess(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const challengeServices = new ChallengeServices(
      globalApplicationContext as IApplicationContext,
    );
    const biometrics = yield challengeServices.biometricEnrollStart();
    yield put(successBiometricEnrollStartAction(biometrics));
    console.log('biometrics ---- ', biometrics);
    yield put(
      biometricEnrollValidationAction({
        requestId: biometrics.requestId,
        encryptionKey: biometrics.encryptionKey,
        response: {
          content: {
            modelVersion: '1.0.0',
            biometricSecret: data.payload.biometricSecret,
          },
        },
      }),
    );
  } catch (e) {
    yield put(errorBiometricEnrollStartAction(e));
    LoggerService.error(e);
  }
}
export function* ChallengeSagas() {
  yield takeEvery(VALIDATE_BIOMETRIC, validateWithBiometric);
  yield takeEvery(START_BIOMETRIC_PROCESS, startBiometricProcess);
  yield takeEvery(VALIDATE_BIOMETRIC_PROCESS, validateBiometricProcess);
}
