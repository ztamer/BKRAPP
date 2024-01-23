import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { VALIFY_KEY_IN_STORE } from './constant';
import { valifyReducer } from './reducer';
import { ValifySagas } from './saga';

class ValifyModule implements IStateModule {
  getRootKeyInStore(): string {
    return VALIFY_KEY_IN_STORE;
  }

  getReducers() {
    return valifyReducer;
  }

  getSagas() {
    return ValifySagas;
  }
}

export const ValifyModuleInstance = new ValifyModule();
