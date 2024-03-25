import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  errorGetUniversitiesAction,
  getMerchantCategoriesFailAction,
  getMerchantCategoriesSuccessAction,
  getMerchantCurrentPageAction,
  getMerchantCurriculumsFailAction,
  getMerchantCurriculumsSuccessAction,
  setLastPageAction,
  successGetUniversitiesAction,
} from '@/store/localStore/merchantStore/action';
import { IMerchantType, Response } from '@/types/schemas/merchant';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import {
  GET_MERCHANT_CATEGORIES,
  GET_MERCHANT_CURRICULUM,
  GET_UNIVERSITIES,
} from '@/store/localStore/merchantStore/constant';

function* fetchMerchants(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const merchantList: Response = yield merchantServices.fetchMerchantList(
      data.payload,
    );
    yield put(successGetUniversitiesAction(merchantList.content));
    yield put(setLastPageAction(merchantList.last));
    yield put(getMerchantCurrentPageAction(merchantList.number));
  } catch (e) {
    yield put(errorGetUniversitiesAction(e));
    LoggerService.error(e);
  }
}
function* fetchCategories(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const merchantList: IMerchantType[] =
      yield merchantServices.fetchMerchantCategoriesList(data.payload);
    const filteredMerchantList = merchantList.filter(
      (merchant: any) => merchant.key,
    );
    yield put(getMerchantCategoriesSuccessAction(filteredMerchantList));
  } catch (e) {
    yield put(getMerchantCategoriesFailAction(e));
    LoggerService.error(e);
  }
}
function* fetchCurriculums(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const merchantList: Response =
      yield merchantServices.fetchMerchantCurriculumList(data.payload);
    yield put(getMerchantCurriculumsSuccessAction(merchantList));
  } catch (e) {
    yield put(getMerchantCurriculumsFailAction(e));
    LoggerService.error(e);
  }
}
export function* MerchantSagas() {
  yield takeEvery(GET_UNIVERSITIES, fetchMerchants);
  yield takeEvery(GET_MERCHANT_CATEGORIES, fetchCategories);
  yield takeEvery(GET_MERCHANT_CURRICULUM, fetchCurriculums);
}
