import {
  IMerchantType,
  MerchantBranchDetails,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import { MERCHANT_KEY_IN_STORE } from './constant';

export const selectMerchantList = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.universitiesList as MerchantBranchDto[];
};
export const selectMerchantPage = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.currentMerchantPage as number;
};
export const selectMerchantIsLastPage = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.isMerchantLastPage;
};
export const selectMerchantSelectedType = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.merchantSelectedType;
};
export const selectMerchantCategoriesList = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.merchantCategories as IMerchantType[];
};
export const selectMerchantCurriculumList = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.merchantCurriculum;
};
export const getMerchantLoaderSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.loading;
};
export const getSelectedMerchantSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.selectedMerchant;
};
export const getMerchantErrorSelector = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.error;
};
export const getMerchantBranchDetailsSelector = (
  state: any,
): MerchantBranchDetails | null => {
  return state[MERCHANT_KEY_IN_STORE]?.branchs;
};

export const getFeaturedSelector = (state: any): MerchantBranchDto[] | null => {
  return state[MERCHANT_KEY_IN_STORE]?.features;
};

export const selectMerchantLocations = (state: any) => {
  return state[MERCHANT_KEY_IN_STORE]?.merchantLocations;
};
