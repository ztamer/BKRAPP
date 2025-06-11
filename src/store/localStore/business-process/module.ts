import { BUSINESS_PROCESS_KEY_IN_STORE } from './constants';
import { businessProcessSagas } from './sagas';
import { businessProcessReducer } from './reducer';
import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';

export class BusinessProcessModule implements IStateModule {
  getRootKeyInStore(): string {
    return BUSINESS_PROCESS_KEY_IN_STORE;
  }

  getReducers() {
    return businessProcessReducer;
  }

  getSagas() {
    return businessProcessSagas;
  }
}

export const moduleInstance = new BusinessProcessModule();
