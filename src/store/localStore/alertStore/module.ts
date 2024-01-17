import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { ALERT_KEY_INSTORE } from './constant';
import { AlertReducer } from './reducer';
import { AlertModuleSagas } from './saga';

class AlertModule implements IStateModule {
  getRootKeyInStore(): string {
    return ALERT_KEY_INSTORE;
  }

  getReducers() {
    return AlertReducer;
  }

  getSagas() {
    return AlertModuleSagas;
  }
}

export const AlertModuleInstance = new AlertModule();
