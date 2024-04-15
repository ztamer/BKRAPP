import { AnyAction } from 'redux';
import { takeEvery, put, getContext } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  errorGetValifyTokenAction,
  errorUpdatePasswordAction,
  errorUploadDocumentAction,
  successGetValifyTokenAction,
  successUpdatePasswordAction,
  successUploadDocumentAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  GET_TERMS_CONDITIONS,
  GET_TOKEN,
  UPDATE_PASSWORD,
  UPLOAD_DOCUMENT,
} from '@/store/localStore/userIdentityStore/constant';
import { UserIdentityServices } from '@/store/localStore/userIdentityStore/service';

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
    const termsList: any = yield identityServices.updatePassword(data.payload);
    yield put(successUpdatePasswordAction(termsList));
  } catch (e) {
    yield put(errorUpdatePasswordAction(e));
    LoggerService.error(e);
  }
}
export function* UserIdentitySagas() {
  yield takeEvery(GET_TOKEN, getIdentityVerificationToken);
  yield takeEvery(UPDATE_PASSWORD, updatePassword);
  yield takeEvery(GET_TERMS_CONDITIONS, fetchTermsAndConditions);
  yield takeEvery(UPLOAD_DOCUMENT, uploadDocument);
}
