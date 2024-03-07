import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  errorGetUniversitiesAction,
  successGetUniversitiesAction,
} from '@/store/localStore/merchantStore/action';
import { UniversityDataItem } from '@/types/schemas/merchant';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import { GET_UNIVERSITIES } from '@/store/localStore/merchantStore/constant';

function* fetchMerchants(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );

    const merchantList: UniversityDataItem[] =
      yield merchantServices.fetchMerchantList(data.payload);
    yield put(successGetUniversitiesAction(merchantList));
  } catch (e) {
    yield put(errorGetUniversitiesAction(e));
    LoggerService.error(e);
  }
}
export function* MerchantSagas() {
  yield takeEvery(GET_UNIVERSITIES, fetchMerchants);
}
