import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { LOOKUP_KEY_IN_STORE } from './constant';
import { lookupReducer } from './reducer';
import { LookupSaga } from './saga';

class LookupModule implements IStateModule {
  getRootKeyInStore(): string {
    return LOOKUP_KEY_IN_STORE;
  }

  getReducers() {
    return lookupReducer;
  }

  getSagas() {
    return LookupSaga;
  }
}

export const LookupModuleInstance = new LookupModule();
