import { LOADER_KEY_INSTORE } from './constant';

export const getshowLoaderSelector = (state: any) =>
  state[LOADER_KEY_INSTORE]?.showLoader;
