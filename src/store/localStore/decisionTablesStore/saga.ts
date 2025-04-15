import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { GET_MIN_AGE } from './constant';
import { DecisionTableServices } from './service';
import { getMinAgeFailureAction, getMinAgeSuccessAction } from './action';

function* getMinAge(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const decisionTablesService = new DecisionTableServices(
      globalApplicationContext as IApplicationContext,
    );

    const response: number | undefined =
      yield decisionTablesService.fetchMinAge();
    if (!response) {
      throw new Error('getMinAge saga: no respnse');
    }
    yield put(getMinAgeSuccessAction(response));
  } catch (error) {
    if (error instanceof Error) {
      yield put(getMinAgeFailureAction(error));
    }
    LoggerService.error(error);
  }
}

export function* decisionTablesSaga() {
  yield takeEvery(GET_MIN_AGE, getMinAge);
}
