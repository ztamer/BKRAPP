import {
  GET_LOAN_REQUESTS_LIST,
  GET_LOAN_REQUESTS_LIST_ERROR,
  GET_LOAN_REQUESTS_LIST_SUCCESS,
  LOAN_REQUEST,
} from './constant';

export const getLoanRequestsListAction = (step: number) => ({
  type: GET_LOAN_REQUESTS_LIST,
  payload: step,
});
export const successGetLoanRequestsListAction = (req?: any) => ({
  type: GET_LOAN_REQUESTS_LIST_SUCCESS,
  payload: req,
});

export const errorGetLoanRequestsListAction = (error: any) => ({
  type: GET_LOAN_REQUESTS_LIST_ERROR,
  payload: error,
});

export const getLoanRequestObject = (error: any) => ({
  type: LOAN_REQUEST,
  payload: error,
});
