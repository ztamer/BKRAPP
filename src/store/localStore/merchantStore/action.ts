import { IMerchantType, MerchantBranchDto } from '@/types/schemas/merchant';
import {
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_SUCCESS,
  GET_UNIVERSITIES_ERROR,
  GET_CURRENT_MERCHANT_PAGE,
  GET_IS_LAST_PAGE,
  SET_SELECTED_MERCHANT,
  SET_SELECTED_MERCHANT_TYPE,
} from './constant';

export const getUniversitiesAction = (req?: any) => ({
  type: GET_UNIVERSITIES,
  payload: req,
});
export const setSelectedMerchantTypeAction = (merchant: IMerchantType) => ({
  type: SET_SELECTED_MERCHANT_TYPE,
  payload: merchant,
});
export const setSelectedMerchantAction = (merchant?: any) => ({
  type: SET_SELECTED_MERCHANT,
  payload: merchant,
});
export const getMerchantCurrentPageAction = (page: number) => ({
  type: GET_CURRENT_MERCHANT_PAGE,
  payload: page,
});
export const setLastPageAction = (page: boolean) => ({
  type: GET_IS_LAST_PAGE,
  payload: page,
});

export const successGetUniversitiesAction = (
  response: MerchantBranchDto[],
) => ({
  type: GET_UNIVERSITIES_SUCCESS,
  payload: response,
});

export const errorGetUniversitiesAction = (error: any) => ({
  type: GET_UNIVERSITIES_ERROR,
  payload: error,
});
