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
} from './constant';
import { BranchesOptions } from './types';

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
