import {
  CUSTOM_API_CALL,
  CUSTOM_API_CALL_FAILURE,
  CUSTOM_API_CALL_RESET,
  CUSTOM_API_CALL_SUCCESS,
} from './constants';
import { CustomGetPayload } from './types';

export const customApiCall = (payload: CustomGetPayload) => ({
  type: CUSTOM_API_CALL,
  payload,
});

export const customApiCallSuccess = (payload: any) => ({
  type: CUSTOM_API_CALL_SUCCESS,
  payload,
});

export const customApiCallFailure = (payload: any) => ({
  type: CUSTOM_API_CALL_FAILURE,
  payload,
});

export const customApiCallReset = () => ({
  type: CUSTOM_API_CALL_RESET,
});
