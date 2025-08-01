import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  getGovernorateSuccessAction,
  getGovernorateErrorAction,
  getOffersSuccessAction,
  getOffersErrorAction,
  getBranchesErrorAction,
  getBranchesSuccessAction,
  getLookupSuccessAction,
  getLookupFailureAction,
  getFilteredGovernorateErrorAction,
  getFilteredGovernorateSuccessAction,
} from './action';
import { LookupServices } from './service';
import {
  GET_LOOKUP,
  GET_BRANCHES_LIST,
  GET_GOVERNORATE_LIST,
  GET_OFFERS_LIST,
  GET_FILTERED_CITIES_LIST,
} from './constant';
import { BranchesOptions } from './types';
import { LookupParams, LookupResponse } from '@/types/schemas/lookups';

function* defaultFetch(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const lookupServices = new LookupServices(
      globalApplicationContext as IApplicationContext,
    );

    const response: LookupResponse | undefined =
      yield lookupServices.defaultLookupFetch(data.payload as LookupParams);
    if (!response) {
      throw new Error('defaultFetch saga: no respnse');
    }
    yield put(getLookupSuccessAction(response.values));
  } catch (error) {
    if (error instanceof Error) {
      yield put(getLookupFailureAction(error));
    }
    LoggerService.error(error);
  }
}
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

function* fetchFilteredGovernorate(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const lookupServices = new LookupServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield lookupServices.fetchFilteredGovernorate();
    yield put(getFilteredGovernorateSuccessAction(response));
  } catch (e) {
    yield put(getFilteredGovernorateErrorAction(e));
    LoggerService.error(e);
  }
}

function* fetchOffers(): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const lookupServices = new LookupServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield lookupServices.fetchOffers();
    yield put(getOffersSuccessAction(response));
  } catch (e) {
    yield put(getOffersErrorAction(e));
    LoggerService.error(e);
  }
}
function* fetchBranches(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const lookupServices = new LookupServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield lookupServices.fetchBranches(
      data?.payload as BranchesOptions,
    );
    yield put(getBranchesSuccessAction(response));
  } catch (e) {
    yield put(getBranchesErrorAction(e));
    LoggerService.error(e);
  }
}

export function* LookupSaga() {
  yield takeEvery(GET_LOOKUP, defaultFetch);
  yield takeEvery(GET_GOVERNORATE_LIST, fetchGovernorate);
  yield takeEvery(GET_FILTERED_CITIES_LIST, fetchFilteredGovernorate);
  yield takeEvery(GET_OFFERS_LIST, fetchOffers);
  yield takeEvery(GET_BRANCHES_LIST, fetchBranches);
}
