import { VALIFY_KEY_IN_STORE } from './constant';

export const getCurrentStepSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.currentStep;
};
export const getBiometricSecretSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.biometricDetails;
};
export const getFAQsList = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.faqList;
};
export const getCardsSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.cardsList;
};
export const getValifyTokenSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.token;
};
export const getTermsSelector = (state: any) => {
  return state[VALIFY_KEY_IN_STORE]?.termsAndConditions;
};
export const getValifyUserObjectSelector = (state: any) => {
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
