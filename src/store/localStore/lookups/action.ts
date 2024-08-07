import {
  GET_GOVERNORATE_LIST,
  GET_GOVERNORATE_LIST_SUCCESS,
  GET_GOVERNORATE_LIST_ERROR,
} from './constant';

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
