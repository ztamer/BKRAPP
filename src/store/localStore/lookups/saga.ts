import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  getGovernorateSuccessAction,
  getGovernorateErrorAction,
} from './action';
import { LookupServices } from './service';
import { GET_GOVERNORATE_LIST } from './constant';

function* fetchGovernorate(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const lookupServices = new LookupServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield lookupServices.fetchGovernorate(data.payload);
    yield put(getGovernorateSuccessAction(response));
  } catch (e) {
    yield put(getGovernorateErrorAction(e));
    LoggerService.error(e);
  }
}

export function* LookupSaga() {
  yield takeEvery(GET_GOVERNORATE_LIST, fetchGovernorate);
}
