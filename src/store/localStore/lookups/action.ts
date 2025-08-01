import { LookupParams, LookupResponseValues } from '@/types/schemas/lookups';
import {
  GET_GOVERNORATE_LIST,
  GET_GOVERNORATE_LIST_SUCCESS,
  GET_GOVERNORATE_LIST_ERROR,
  GET_OFFERS_LIST_ERROR,
  GET_OFFERS_LIST,
  GET_OFFERS_LIST_SUCCESS,
  GET_BRANCHES_LIST,
  GET_BRANCHES_LIST_SUCCESS,
  GET_BRANCHES_LIST_ERROR,
  GET_LOOKUP,
  GET_LOOKUP_SUCCESS,
  GET_LOOKUP_ERROR,
  GET_FILTERED_CITIES_LIST,
  GET_FILTERED_CITIES_LIST_SUCCESS,
  GET_FILTERED_CITIES_LIST_ERROR,
} from './constant';
import { BranchesOptions } from './types';

export const getLookupAction = (payload: LookupParams) => ({
  type: GET_LOOKUP,
  payload,
});
export const getLookupSuccessAction = (payload: LookupResponseValues) => ({
  type: GET_LOOKUP_SUCCESS,
  payload,
});
export const getLookupFailureAction = (error: Error) => ({
  type: GET_LOOKUP_ERROR,
  error,
});

export const getGovernorateAction = (req?: any) => ({
  type: GET_GOVERNORATE_LIST,
  payload: req,
});

export const getGovernorateSuccessAction = (response: any) => ({
  type: GET_GOVERNORATE_LIST_SUCCESS,
  payload: response,
});

export const getGovernorateErrorAction = (error: any) => ({
  type: GET_GOVERNORATE_LIST_ERROR,
  payload: error,
});

export const getFilteredGovernorateAction = (req?: any) => ({
  type: GET_FILTERED_CITIES_LIST,
  payload: req,
});

export const getFilteredGovernorateSuccessAction = (response: any) => ({
  type: GET_FILTERED_CITIES_LIST_SUCCESS,
  payload: response,
});

export const getFilteredGovernorateErrorAction = (error: any) => ({
  type: GET_FILTERED_CITIES_LIST_ERROR,
  payload: error,
});
export const getOffersAction = () => ({
  type: GET_OFFERS_LIST,
});

export const getOffersSuccessAction = (response: any) => ({
  type: GET_OFFERS_LIST_SUCCESS,
  payload: response,
});

export const getOffersErrorAction = (error: any) => ({
  type: GET_OFFERS_LIST_ERROR,
  payload: error,
});

export const getBranchesAction = (options?: BranchesOptions) => ({
  type: GET_BRANCHES_LIST,
  payload: options,
});

export const getBranchesSuccessAction = (response: any) => ({
  type: GET_BRANCHES_LIST_SUCCESS,
  payload: response,
});

export const getBranchesErrorAction = (error: any) => ({
  type: GET_BRANCHES_LIST_ERROR,
  payload: error,
});
