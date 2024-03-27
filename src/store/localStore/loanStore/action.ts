import {
  GET_ACTIVE_LOAN_REQUEST,
  GET_ACTIVE_LOAN_REQUEST_ERROR,
  GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  LOAN_REQUEST,
} from './constant';

export const getLoanRequestsListAction = (nId?: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST,
  payload: nId,
});
export const successGetActiveLoanRequestAction = (req?: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST_SUCCESS,
  payload: req,
});

export const errorGetActiveLoanRequestAction = (error: any) => ({
  type: GET_ACTIVE_LOAN_REQUEST_ERROR,
  payload: error,
});

export const getLoanRequestObject = (error: any) => ({
  type: LOAN_REQUEST,
  payload: error,
});
