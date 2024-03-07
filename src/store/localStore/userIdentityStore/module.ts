import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { VALIFY_KEY_IN_STORE } from './constant';
import { UserIdentityReducer } from './reducer';
import { UserIdentitySagas } from './saga';

class UserIdentityModule implements IStateModule {
  getRootKeyInStore(): string {
    return VALIFY_KEY_IN_STORE;
  }

  getReducers() {
    return UserIdentityReducer;
  }

  getSagas() {
    return UserIdentitySagas;
  }
}

export const UserIdentityModuleInstance = new UserIdentityModule();
