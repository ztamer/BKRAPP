import { APIS } from '@/config/endPoints';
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

export const fetchLoansList = async (dispatch: any) => {
  try {
    dispatch(getLoanRequestsListAction);
    const loansResponse = await fetch(
      APIS.PRIVATE.LOANS.GET_LOANS.url as RequestInfo,
      {
        method: APIS.PRIVATE.LOANS.GET_LOANS.method,
      },
    );
    if (!loansResponse.ok) {
      dispatch(errorGetLoanRequestsListAction(loansResponse));
      return;
    }
    dispatch(successGetLoanRequestsListAction(loansResponse));
  } catch (error) {
    dispatch(errorGetLoanRequestsListAction(error));
  }
};
