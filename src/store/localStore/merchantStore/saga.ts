import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import {
  errorGetUniversitiesAction,
  getFeaturedErrorAction,
  getFeaturedSuccessAction,
  getMerchantBranchDetailsFailAction,
  getMerchantBranchDetailsSuccessAction,
  getMerchantCategoriesFailAction,
  getMerchantCategoriesSuccessAction,
  getMerchantCurrentPageAction,
  getMerchantCurriculumsFailAction,
  getMerchantCurriculumsSuccessAction,
  getMerchantLocationsErrorAction,
  getMerchantLocationsSuccessAction,
  setLastPageAction,
  successGetUniversitiesAction,
} from '@/store/localStore/merchantStore/action';
import {
  IMerchantType,
  MerchantBranch,
  MerchantBranchDetails,
  Response,
} from '@/types/schemas/merchant';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import {
  GET_FEATURED,
  GET_MERCHANT_BRANCH_DETAILS,
  GET_MERCHANT_CATEGORIES,
  GET_MERCHANT_CURRICULUM,
  GET_MERCHANT_LOCATIONS,
  GET_UNIVERSITIES,
} from '@/store/localStore/merchantStore/constant';
import { MerchantListPayload, MerchantListQueryParams } from './types';

function* fetchMerchants(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const merchantList: Response = yield merchantServices.fetchMerchantList(
      data.payload?.body as MerchantListPayload,
      data.payload?.queryParams as MerchantListQueryParams,
    );
    yield put(successGetUniversitiesAction(merchantList.content));
    yield put(setLastPageAction(merchantList.last));
    yield put(getMerchantCurrentPageAction(merchantList.number));
  } catch (e) {
    yield put(errorGetUniversitiesAction(e));
    LoggerService.error(e);
  }
}

function* fetchFeatured(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const featuredList: MerchantBranch[] =
      yield merchantServices.fetchFeaturedList(data.payload);

    yield put(getFeaturedSuccessAction(featuredList));
  } catch (e) {
    yield put(getFeaturedErrorAction(e));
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
function* fetchMerchantBranchDetails(
  action: AnyAction,
): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const branchDetails: MerchantBranchDetails =
      yield merchantServices.fetchMerchantBranchDetails(
        action.payload as { id: number },
      );
    yield put(getMerchantBranchDetailsSuccessAction(branchDetails));
  } catch (error) {
    if (error instanceof Error) {
      yield put(getMerchantBranchDetailsFailAction(error));
    }
    LoggerService.error(error);
  }
}

function* fetchMerchantLocations(action: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new MerchantServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield merchantServices.fetchMerchantLocations(
      action.payload,
    );
    yield put(getMerchantLocationsSuccessAction(response));
  } catch (e) {
    yield put(getMerchantLocationsErrorAction(e));
    LoggerService.error(e);
  }
}

export function* MerchantSagas() {
  yield takeEvery(GET_UNIVERSITIES, fetchMerchants);
  yield takeEvery(GET_MERCHANT_CATEGORIES, fetchCategories);
  yield takeEvery(GET_MERCHANT_CURRICULUM, fetchCurriculums);
  yield takeEvery(GET_MERCHANT_BRANCH_DETAILS, fetchMerchantBranchDetails);
  yield takeEvery(GET_FEATURED, fetchFeatured);
  yield takeEvery(GET_MERCHANT_LOCATIONS, fetchMerchantLocations);
}
