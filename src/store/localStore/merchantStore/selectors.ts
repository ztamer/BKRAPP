import { UniversityDataItem } from '@/types/schemas/merchant';
import { MERCHANT_KEY_IN_STORE } from './constant';

export const selectMerchantList = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.universitiesList as UniversityDataItem[];
};
export const selectMerchantPage = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.currentMerchantPage as number;
};
export const selectMerchantIsLastPage = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.isMerchantLastPage;
};
export const getMerchantLoaderSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.loading;
};
export const getSelectedMerchantSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.selectedMerchant;
};
export const getMerchantErrorSelector = (state: any) => {
  state[MERCHANT_KEY_IN_STORE]?.error;
};
