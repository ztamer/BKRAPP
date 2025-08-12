import { LookupResponseValues } from '@/types/schemas/lookups';
import { LOOKUP_KEY_IN_STORE } from './constant';

export const lookupSelector = (state: any): LookupResponseValues | null => {
  return state[LOOKUP_KEY_IN_STORE]?.defaultLookup;
};

export const governorateListSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.gervornateList;
};

export const filteredGovernorateListSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.filteredGovList;
};

export const offersListSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.offers;
};

export const branchesListSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.branches;
};

export const lookupLoadingSelector = (state: any): boolean => {
  return state[LOOKUP_KEY_IN_STORE]?.loading;
};
export const lookupErrorSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.error;
};
