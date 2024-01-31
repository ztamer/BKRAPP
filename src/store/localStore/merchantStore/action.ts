import { APIS } from '@/config/endPoints';
import { UniversityDataItem } from '@/types/schemas/merchant';
import {
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_SUCCESS,
  GET_UNIVERSITIES_ERROR,
} from './constant';

export const getUniversitiesAction = (req?: any) => ({
  type: GET_UNIVERSITIES,
  payload: req,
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
    const respBody = await response.json();
    if (!response.ok) {
      dispatch(errorGetUniversitiesAction(respBody));
      return;
    }
    dispatch(
      successGetUniversitiesAction(respBody.content as UniversityDataItem[]),
    );
  } catch (error) {
    dispatch(errorGetUniversitiesAction(error));
  }
};
