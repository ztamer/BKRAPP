import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { CUSTOM_KEY_IN_STORE } from './constants';
import { customReducer } from './reducer';
import { customSagas } from './sagas';

export class CustomModule implements IStateModule {
  getRootKeyInStore(): string {
    return CUSTOM_KEY_IN_STORE;
  }

  getReducers() {
    return customReducer;
  }

  getSagas() {
    return customSagas;
  }
}

export const moduleInstance = new CustomModule();
