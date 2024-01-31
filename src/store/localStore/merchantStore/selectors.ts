import { UniversityDataItem } from '@/types/schemas/merchant';
import { MERCHANT_KEY_IN_STORE } from './constant';

export const getMerchantListSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.universitiesList as UniversityDataItem[];
};
export const getMerchantLoaderSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.loading;
};
export const getMerchantErrorSelector = (state: any) => {
  state[MERCHANT_KEY_IN_STORE]?.error;
};
