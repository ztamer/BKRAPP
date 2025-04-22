import { CUSTOM_KEY_IN_STORE } from './constants';

export const customGetResultSelector = (state: any) =>
  state[CUSTOM_KEY_IN_STORE]?.getResult;
export const customIsLoadingSelector = (state: any) =>
  state[CUSTOM_KEY_IN_STORE]?.isLoading;
export const customErrorSelector = (state: any) =>
  state[CUSTOM_KEY_IN_STORE]?.error;
