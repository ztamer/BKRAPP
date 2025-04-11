import {
  GET_MIN_AGE,
  GET_MIN_AGE_SUCCESS,
  GET_MIN_AGE_ERROR,
} from './constant';

export const getMinAgeAction = () => ({
  type: GET_MIN_AGE,
});

export const getMinAgeSuccessAction = (payload: number | undefined) => ({
  type: GET_MIN_AGE_SUCCESS,
  payload,
});

export const getMinAgeFailureAction = (error: Error) => ({
  type: GET_MIN_AGE_ERROR,
  error,
});
