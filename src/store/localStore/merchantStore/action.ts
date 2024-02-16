import { APIS } from '@/config/endPoints';
import {
  MerchantResponseData,
  UniversityDataItem,
} from '@/types/schemas/merchant';
import { UNIVERSITY_DATA } from '@/__mocks__/simulator';
import {
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_SUCCESS,
  GET_UNIVERSITIES_ERROR,
  GET_CURRENT_MERCHANT_PAGE,
  GET_IS_LAST_PAGE,
  SET_SELECTED_MERCHANT,
} from './constant';

export const getUniversitiesAction = (req?: any) => ({
  type: GET_UNIVERSITIES,
  payload: req,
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
  response: UniversityDataItem[],
) => ({
  type: GET_UNIVERSITIES_SUCCESS,
  payload: response,
});

export const errorGetUniversitiesAction = (error: any) => ({
  type: GET_UNIVERSITIES_ERROR,
  payload: error,
});
export const fetchUniversities = async (dispatch: any, reqFormData?: any) => {
  let formData = {};
  try {
    if (reqFormData) {
      formData = reqFormData;
    }
    dispatch(getUniversitiesAction());
    const response = await fetch(
      APIS.PUBLIC.MERCHANTS.GET_UNIVERSITIES.url as RequestInfo,
      {
        method: APIS.PUBLIC.MERCHANTS.GET_UNIVERSITIES.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      },
    );
    const respBody: MerchantResponseData = await response.json();
    if (!response.ok) {
      dispatch(errorGetUniversitiesAction(respBody));
      dispatch(successGetUniversitiesAction(UNIVERSITY_DATA));
      return;
    }
    dispatch(successGetUniversitiesAction(respBody.content));
    dispatch(setLastPageAction(respBody.last));
    dispatch(getMerchantCurrentPageAction(respBody.pageable.pageNumber));
  } catch (error) {
    dispatch(errorGetUniversitiesAction(error));
  }
};
