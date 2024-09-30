import { ISavedUserMasterCard } from '@/types/schemas/card';
import { SagaPayload } from '@/types/schemas/sagaPayload';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  errorDeleteSavedCard,
  errorGetSavedCardsAction,
  errorUpdateSavedCard,
  successDeleteSavedCard,
  successGetSavedCardsAction,
  successUpdateSavedCard,
} from './action';
import {
  DELETE_SAVED_CARD,
  GET_SAVED_CARDS,
  UPDATE_SAVED_CARD,
} from './constant';
import { PaymentCardsServices } from './service';
import { IDeleteSavedCard, IUpdateSavedCard } from './types';

function* fetchSavedCards(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new PaymentCardsServices(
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

function* updateSavedCard({
  payload,
}: SagaPayload<IUpdateSavedCard>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new PaymentCardsServices(
      globalApplicationContext as IApplicationContext,
    );
    const updateResponse: ISavedUserMasterCard =
      yield identityServices.updateSavedCard(payload);
    yield put(
      successUpdateSavedCard({
        cardLabel: updateResponse?.displayName,
        cardId: updateResponse?.id,
        isDefault: updateResponse?.isDefault,
      }),
    );
  } catch (e) {
    yield put(errorUpdateSavedCard(e));
    LoggerService.error(e);
  }
}

function* deleteSavedCard({
  payload,
}: SagaPayload<IDeleteSavedCard>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const identityServices = new PaymentCardsServices(
      globalApplicationContext as IApplicationContext,
    );
    yield identityServices.deleteSavedCard(payload);
    yield put(successDeleteSavedCard(payload));
  } catch (e) {
    yield put(errorDeleteSavedCard(e));
    LoggerService.error(e);
  }
}

export function* paymentCardsSagas() {
  yield takeEvery(GET_SAVED_CARDS, fetchSavedCards);
  yield takeEvery(UPDATE_SAVED_CARD, updateSavedCard);
  yield takeEvery(DELETE_SAVED_CARD, deleteSavedCard);
}
