import { AUTH_KEY_IN_STORE } from './constants';
import { authSagas } from './sagas';
import { authReducer } from './reducer';
import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';

export class AuthModule implements IStateModule {
  getRootKeyInStore(): string {
    return AUTH_KEY_IN_STORE;
  }

  getReducers() {
    return authReducer;
  }

  getSagas() {
    return authSagas;
  }
}

export const moduleInstance = new AuthModule();
