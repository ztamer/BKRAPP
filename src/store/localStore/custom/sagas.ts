import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import { CUSTOM_API_CALL } from './constants';
import { customApiCallFailure, customApiCallSuccess } from './actions';
import { CustomService } from './service';

export function* customApiCall({ payload }: any): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const customService = new CustomService(
      globalApplicationContext as IApplicationContext,
    );
    const list = yield customService.customApiCall(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      payload?.endpoint,
      payload?.requestData,
      payload?.options,
    );
    yield put(customApiCallSuccess({ list }));
  } catch (e) {
    yield put(customApiCallFailure(e));
    LoggerService.error(e);
  }
}

export function* customSagas() {
  yield takeEvery(CUSTOM_API_CALL, customApiCall);
}
