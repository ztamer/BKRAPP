import {
  errorDeleteSavedCard,
  errorFetchDocumentsAction,
  errorGetDocumentByIdAction,
  errorGetFAQsAction,
  errorGetSavedCardsAction,
  errorGetTermsAndConditionsAction,
  errorGetValifyTokenAction,
  errorUpdatePasswordAction,
  errorUpdateProfileAction,
  errorUpdateSavedCard,
  errorUploadDocumentAction,
  getTermsConditionsByNameErrorAction,
  getTermsConditionsByNameSuccessAction,
  successDeleteSavedCard,
  successFetchDocumentsAction,
  successGetDocumentByIdAction,
  successGetFAQsAction,
  successGetSavedCardsAction,
  successGetTermsAndConditionsAction,
  successGetValifyConfigAction,
  successGetValifyTokenAction,
  successUpdatePasswordAction,
  successUpdateProfileAction,
  successUpdateSavedCard,
  successUploadDocumentAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  DELETE_SAVED_CARD,
  FETCH_DOCUMENT,
  GET_DOCUMENT_BY_ID,
  GET_FAQS,
  GET_SAVED_CARDS,
  GET_TERMS_CONDITIONS,
  GET_TERMS_CONDITIONS_BY_NAME,
  GET_TOKEN,
  GET_VALIFY_CONFIG,
  UPDATE_PASSWORD,
  UPDATE_PROFILE,
  UPDATE_SAVED_CARD,
  UPLOAD_DOCUMENT,
} from '@/store/localStore/userIdentityStore/constant';
import { UserIdentityServices } from '@/store/localStore/userIdentityStore/service';
import { ISavedUserMasterCard } from '@/types/schemas/card';
import { SagaPayload } from '@/types/schemas/sagaPayload';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IDeleteSavedCard,
  IUpdateSavedCard,
  ValifyConfigResponse,
} from './types';

function* getIdentityVerificationToken(
  data: AnyAction,
): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    console.warn('data.payload', data.payload);

    const listIssued: any = yield identityServices.fetchOCRToken(
      data.payload as boolean,
    );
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

function* fetchTermsAndConditionsByName(
  data: AnyAction,
): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );

    const termsList: any = yield identityServices.fetchTermsAndConditionsByName(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      data.payload,
    );
    yield put(getTermsConditionsByNameSuccessAction(termsList));
  } catch (e) {
    yield put(getTermsConditionsByNameErrorAction(e));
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
function* fetchDocuments(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );

    const termsList: any = yield identityServices.documentsListPerUser(
      data.payload,
    );
    yield put(successFetchDocumentsAction(termsList));
  } catch (e) {
    yield put(errorFetchDocumentsAction(e));
    LoggerService.error(e);
  }
}
function* fetchDocumentContent(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );

    const termsList: any = yield identityServices.getDocumentContent(
      data.payload,
    );
    yield put(successGetDocumentByIdAction(termsList));
  } catch (e) {
    yield put(errorGetDocumentByIdAction(e));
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
function* fetchSavedCards(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const cards: ISavedUserMasterCard[] =
      yield identityServices.getSavedCards();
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

function* fetchValifyConfig(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new UserIdentityServices(
      globalApplicationContext as IApplicationContext,
    );
    const valifyConfig: ValifyConfigResponse =
      yield identityServices.fetchValifyConfig();
    yield put(successGetValifyConfigAction(valifyConfig));
  } catch (e) {
    yield put(errorGetValifyTokenAction(e));
    LoggerService.error(e);
  }
}

function* updateSavedCard({
  payload,
}: SagaPayload<IUpdateSavedCard>): Generator<any, any, any> {
  try {
    yield put(successUpdateSavedCard(payload));
  } catch (e) {
    yield put(errorUpdateSavedCard(e));
    LoggerService.error(e);
  }
}

function* deleteSavedCard({
  payload,
}: SagaPayload<IDeleteSavedCard>): Generator<any, any, any> {
  try {
    yield put(successDeleteSavedCard(payload));
  } catch (e) {
    yield put(errorDeleteSavedCard(e));
    LoggerService.error(e);
  }
}

export function* UserIdentitySagas() {
  yield takeEvery(GET_TOKEN, getIdentityVerificationToken);
  yield takeEvery(GET_FAQS, fetchFAQsList);
  yield takeEvery(GET_SAVED_CARDS, fetchSavedCards);
  yield takeEvery(UPDATE_PASSWORD, updatePassword);
  yield takeEvery(GET_TERMS_CONDITIONS, fetchTermsAndConditions);
  yield takeEvery(UPLOAD_DOCUMENT, uploadDocument);
  yield takeEvery(UPDATE_PROFILE, updateProfile);
  yield takeEvery(FETCH_DOCUMENT, fetchDocuments);
  yield takeEvery(GET_DOCUMENT_BY_ID, fetchDocumentContent);
  yield takeEvery(GET_VALIFY_CONFIG, fetchValifyConfig);
  yield takeEvery(GET_TERMS_CONDITIONS_BY_NAME, fetchTermsAndConditionsByName);
  yield takeEvery(UPDATE_SAVED_CARD, updateSavedCard);
  yield takeEvery(DELETE_SAVED_CARD, deleteSavedCard);
}
