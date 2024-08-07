import { LOOKUP_KEY_IN_STORE } from './constant';

export const governorateListSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.gervornateList;
};
export const isGettingGovernorateSelector = (state: any) => {
  return state[LOOKUP_KEY_IN_STORE]?.iLoading;
};
