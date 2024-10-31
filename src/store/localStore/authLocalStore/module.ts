import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { AUTH_LOCAL_KEY_IN_STORE } from './constant';
import { authLocalReducer } from './reducer';
import { AuthLocalSagas } from './saga';

class AuthLocalModule implements IStateModule {
  getRootKeyInStore(): string {
    return AUTH_LOCAL_KEY_IN_STORE;
  }

  getReducers() {
    return authLocalReducer;
  }

  getSagas() {
    return AuthLocalSagas;
  }
}

export const AuthLocalModuleInstance = new AuthLocalModule();
