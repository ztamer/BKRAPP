import { AnyAction } from 'redux';
import { takeEvery, put, getContext } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  biometricEnrollValidationAction,
  errorBiometricEnrollStartAction,
  errorBiometricEnrollValidationAction,
  errorGetFAQsAction,
  errorGetSavedCardsAction,
  errorGetTermsAndConditionsAction,
  errorGetValifyTokenAction,
  errorUpdatePasswordAction,
  errorUpdateProfileAction,
  errorUploadDocumentAction,
  errorValidateBiometricAction,
  successBiometricEnrollStartAction,
  successBiometricEnrollValidationAction,
  successGetFAQsAction,
  successGetSavedCardsAction,
  successGetTermsAndConditionsAction,
  successGetValifyTokenAction,
  successUpdatePasswordAction,
  successUpdateProfileAction,
  successUploadDocumentAction,
  successValidateBiometricAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  GET_FAQS,
  GET_SAVED_CARDS,
  GET_TERMS_CONDITIONS,
  GET_TOKEN,
  START_BIOMETRIC_PROCESS,
  UPDATE_PASSWORD,
  UPDATE_PROFILE,
  UPLOAD_DOCUMENT,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_PROCESS,
} from '@/store/localStore/userIdentityStore/constant';
import { UserIdentityServices } from '@/store/localStore/userIdentityStore/service';
import { CardObject } from '@/types/schemas/card';

function* getIdentityVerificationToken(
  data: AnyAction,
): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    console.warn('data.payload', data.payload);

    const listIssued: any = yield identityServices.fetchOCRToken(data.payload);
    yield put(successGetValifyTokenAction(listIssued));
  } catch (e) {
    yield put(errorGetValifyTokenAction(e));
    LoggerService.error(e);
  }
}
function* fetchTermsAndConditions(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );

    const termsList: any = yield identityServices.fetchTermsAndConditions(
      data.payload,
    );
    yield put(successGetTermsAndConditionsAction(termsList));
  } catch (e) {
    yield put(errorGetTermsAndConditionsAction(e));
    LoggerService.error(e);
  }
}
function* uploadDocument(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );

    const termsList: any = yield identityServices.uploadDocuments(data.payload);
    yield put(successUploadDocumentAction(termsList));
  } catch (e) {
    yield put(errorUploadDocumentAction(e));
    LoggerService.error(e);
  }
}
function* updatePassword(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const updateResponse: any = yield identityServices.updatePassword(
      data.payload,
    );
    yield put(successUpdatePasswordAction(updateResponse));
  } catch (e) {
    yield put(errorUpdatePasswordAction(e));
    LoggerService.error(e);
  }
}
function* updateProfile(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const updateResponse: any = yield identityServices.updateProfileDetails(
      data.payload,
    );
    yield put(successUpdateProfileAction(updateResponse));
  } catch (e) {
    yield put(errorUpdateProfileAction(e));
    LoggerService.error(e);
  }
}
function* fetchSavedCards(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const cards: CardObject[] = yield identityServices.getSavedCards(
      data.payload,
    );
    yield put(successGetSavedCardsAction(cards));
  } catch (e) {
    yield put(errorGetSavedCardsAction(e));
    LoggerService.error(e);
  }
}
function* fetchFAQsList(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const cards: any[] = yield identityServices.getFaqService();
    yield put(successGetFAQsAction(cards));
  } catch (e) {
    yield put(errorGetFAQsAction(e));
    LoggerService.error(e);
  }
}
function* validateWithBiometric(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const cards: CardObject[] = yield identityServices.biometricValidation(
      data.payload,
    );
    yield put(successValidateBiometricAction(cards));
  } catch (e) {
    yield put(errorValidateBiometricAction(e));
    LoggerService.error(e);
  }
}
function* validateBiometricProcess(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const cards: CardObject[] =
      yield identityServices.biometricEnrollValidation(data.payload);
    yield put(successBiometricEnrollValidationAction(cards));
  } catch (e) {
    yield put(errorBiometricEnrollValidationAction(e));
    LoggerService.error(e);
  }
}
function* startBiometricProcess(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const biometrics = yield identityServices.biometricEnrollStart(
      data.payload,
    );
    yield put(successBiometricEnrollStartAction(biometrics));
    console.log('biometrics ---- ', biometrics);
    yield put(
      biometricEnrollValidationAction({
        requestId: '{{request-id}}',
        encryptionKey: '{{encryption-key}}',
        response: {
          content: {
            modelVersion: '1.0.0',
            biometricSecret: '{{hmacSecret}}',
          },
        },
      }),
    );
  } catch (e) {
    yield put(errorBiometricEnrollStartAction(e));
    LoggerService.error(e);
  }
}
export function* UserIdentitySagas() {
  yield takeEvery(GET_TOKEN, getIdentityVerificationToken);
  yield takeEvery(GET_FAQS, fetchFAQsList);
  yield takeEvery(GET_SAVED_CARDS, fetchSavedCards);
  yield takeEvery(VALIDATE_BIOMETRIC, validateWithBiometric);
  yield takeEvery(START_BIOMETRIC_PROCESS, startBiometricProcess);
  yield takeEvery(VALIDATE_BIOMETRIC_PROCESS, validateBiometricProcess);
  yield takeEvery(UPDATE_PASSWORD, updatePassword);
  yield takeEvery(GET_TERMS_CONDITIONS, fetchTermsAndConditions);
  yield takeEvery(UPLOAD_DOCUMENT, uploadDocument);
  yield takeEvery(UPDATE_PROFILE, updateProfile);
}
