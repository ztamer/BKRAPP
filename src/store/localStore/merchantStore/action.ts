import {
  IMerchantType,
  MerchantBranchAcademicYearDto,
  MerchantBranchDetails,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import {
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_SUCCESS,
  GET_UNIVERSITIES_ERROR,
  GET_CURRENT_MERCHANT_PAGE,
  GET_IS_LAST_PAGE,
  SET_SELECTED_MERCHANT,
  SET_SELECTED_MERCHANT_TYPE,
  GET_MERCHANT_CATEGORIES,
  GET_MERCHANT_CATEGORIES_SUCCESS,
  GET_MERCHANT_CATEGORIES_ERROR,
  GET_MERCHANT_CURRICULUM,
  GET_MERCHANT_CURRICULUM_SUCCESS,
  GET_MERCHANT_CURRICULUM_ERROR,
  RESET_UNIVERSITIES,
  GET_FEATURED,
  GET_FEATURED_SUCCESS,
  GET_FEATURED_ERROR,
  GET_MERCHANT_BRANCH_DETAILS,
  GET_MERCHANT_BRANCH_DETAILS_SUCCESS,
  GET_MERCHANT_BRANCH_DETAILS_ERROR,
  CLEAR_MERCHANT_DETAILS,
  GET_MERCHANT_LOCATIONS,
  GET_MERCHANT_LOCATIONS_SUCCESS,
  GET_MERCHANT_LOCATIONS_ERROR,
} from './constant';
import { GetMerchantListActionPayload } from './types';

// Featured actions
export const getFeaturedAction = (req?: any) => ({
  type: GET_FEATURED,
  payload: req,
});

export const getFeaturedSuccessAction = (response: any) => ({
  type: GET_FEATURED_SUCCESS,
  payload: response,
});

export const getFeaturedErrorAction = (error: any) => ({
  type: GET_FEATURED_ERROR,
  payload: error,
});

export const getUniversitiesAction = (req: GetMerchantListActionPayload) => ({
  type: GET_UNIVERSITIES,
  payload: req,
});
export const resetUniversitiesAction = () => ({
  type: RESET_UNIVERSITIES,
});
export const setSelectedMerchantTypeAction = (merchant: IMerchantType) => ({
  type: SET_SELECTED_MERCHANT_TYPE,
  payload: merchant,
});
export const setSelectedMerchantAction = (
  merchant?: MerchantBranchAcademicYearDto,
) => ({
  type: SET_SELECTED_MERCHANT,
  payload: merchant,
});

export const getMerchantCurrentPageAction = (page: number) => ({
  type: GET_CURRENT_MERCHANT_PAGE,
  payload: page,
});
export const getMerchantCategoriesAction = (req?: any) => ({
  type: GET_MERCHANT_CATEGORIES,
  payload: req,
});
export const getMerchantCategoriesSuccessAction = (response: any) => ({
  type: GET_MERCHANT_CATEGORIES_SUCCESS,
  payload: response,
});
export const getMerchantCategoriesFailAction = (error: any) => ({
  type: GET_MERCHANT_CATEGORIES_ERROR,
  payload: error,
});
export const getMerchantCurriculumAction = (req?: any) => ({
  type: GET_MERCHANT_CURRICULUM,
  payload: req,
});
export const getMerchantCurriculumsSuccessAction = (response: any) => ({
  type: GET_MERCHANT_CURRICULUM_SUCCESS,
  payload: response,
});
export const getMerchantCurriculumsFailAction = (error: any) => ({
  type: GET_MERCHANT_CURRICULUM_ERROR,
  payload: error,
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

export const getMerchantBranchDetails = (payload: { id: number }) => ({
  type: GET_MERCHANT_BRANCH_DETAILS,
  payload,
});
export const getMerchantBranchDetailsSuccessAction = (
  branchs: MerchantBranchDetails,
) => ({
  type: GET_MERCHANT_BRANCH_DETAILS_SUCCESS,
  payload: branchs,
});
export const getMerchantBranchDetailsFailAction = (error: Error) => ({
  type: GET_MERCHANT_BRANCH_DETAILS_ERROR,
  payload: error,
});

export const clearMerchantDetails = () => ({
  type: CLEAR_MERCHANT_DETAILS,
});

export const getMerchantLocationsAction = (params: {
  academicLevel: string;
}) => ({
  type: GET_MERCHANT_LOCATIONS,
  payload: params,
});
export const getMerchantLocationsSuccessAction = (response: any) => ({
  type: GET_MERCHANT_LOCATIONS_SUCCESS,
  payload: response,
});
export const getMerchantLocationsErrorAction = (error: any) => ({
  type: GET_MERCHANT_LOCATIONS_ERROR,
  payload: error,
});
