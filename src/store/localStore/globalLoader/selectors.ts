import { LOADER_KEY_INSTORE } from './constant';
import { GlobalLoaderInitialState } from './types';

export const getshowLoaderSelector = (state: {
  [LOADER_KEY_INSTORE]: GlobalLoaderInitialState;
}) => state[LOADER_KEY_INSTORE]?.showLoader;
