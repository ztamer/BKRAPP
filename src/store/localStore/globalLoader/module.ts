import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { LOADER_KEY_INSTORE } from './constant';
import { LoaderReducer } from './reducer';
import { LoaderSagas } from './saga';

class LoaderModule implements IStateModule {
  getRootKeyInStore(): string {
    return LOADER_KEY_INSTORE;
  }

  getReducers() {
    return LoaderReducer;
  }

  getSagas() {
    return LoaderSagas;
  }
}

export const LoaderModuleInstance = new LoaderModule();
