import { OCRResponseRoot } from '@/types/valify/valifyResponseType';
import { VALIFY_KEY_IN_STORE } from './constant';
import { OtpType, Term } from './types';

export const getCurrentStepSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.currentStep;
};
export const getFAQsList = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.faqList;
};
export const getValifyTokenSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.token;
};
export const getTermsSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.termsAndConditions;
};
export const getValifyUserObjectSelector = (state: any): OCRResponseRoot => {
  return state[VALIFY_KEY_IN_STORE]?.userData;
};
export const getUserDocumentsSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.documentsList;
};
export const getLoaderSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.loading;
};
export const getErrorSelector = (state: any) => {
  state[VALIFY_KEY_IN_STORE]?.error;
};

export const getValifyConfigSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.valifyConfig;
};

export const getTermsConditionByNameSelector = (state: any): Term => {
  return state[VALIFY_KEY_IN_STORE]?.termsAndConditionsByName;
};

export const getOtpPhoneSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.otpPhone;
};

export const getOtpEmailSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.otpEmail;
};

export const getOtpTypeSelector = (state: any): OtpType => {
  return state[VALIFY_KEY_IN_STORE]?.otpType;
};

export const getTaskDataSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.taskData;
};

export const getFinalLoaderSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.finalLoader;
};

export const getOtpModalShownSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.otpModalShown;
};

export const getDisableChangeRecipientSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.disableChangeRecipient;
};

export const isUpdatedProfileSuccess = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.isSuccess;
};
export const isOTPSuccessSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.isOTPSuccess;
};
