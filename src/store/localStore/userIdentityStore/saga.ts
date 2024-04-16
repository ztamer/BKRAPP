import { AnyAction } from 'redux';
import { takeEvery, put, getContext } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  errorGetSavedCardsAction,
  errorGetValifyTokenAction,
  errorUpdatePasswordAction,
  errorUploadDocumentAction,
  errorValidateBiometricAction,
  successGetSavedCardsAction,
  successGetValifyTokenAction,
  successUpdatePasswordAction,
  successUploadDocumentAction,
  successValidateBiometricAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  GET_SAVED_CARDS,
  GET_TERMS_CONDITIONS,
  GET_TOKEN,
  UPDATE_PASSWORD,
  UPLOAD_DOCUMENT,
  VALIDATE_BIOMETRIC,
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
    yield put(successGetValifyTokenAction(termsList));
  } catch (e) {
    yield put(errorGetValifyTokenAction(e));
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
    // yield put(
    //   validateWithBiometric({
    //     requestId: updateResponse.requestId,
    //     encryptionKey: updateResponse.encryptionKey,
    //     response: {
    //       modelVersion: '1.0.0',
    //       hmac: updateResponse.encryptionKey,
    //     },
    //   }),
    // );
  } catch (e) {
    yield put(errorUpdatePasswordAction(e));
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
export function* UserIdentitySagas() {
  yield takeEvery(GET_TOKEN, getIdentityVerificationToken);
  yield takeEvery(GET_SAVED_CARDS, fetchSavedCards);
  yield takeEvery(VALIDATE_BIOMETRIC, validateWithBiometric);
  yield takeEvery(UPDATE_PASSWORD, updatePassword);
  yield takeEvery(GET_TERMS_CONDITIONS, fetchTermsAndConditions);
  yield takeEvery(UPLOAD_DOCUMENT, uploadDocument);
}
