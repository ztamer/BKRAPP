import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { NOTIFICATION_KEY_IN_STORE } from './constants';
import { navigationReducer } from './reducer';

class NavigationModule implements IStateModule {
  getSagas() {
    return function* NavigationSagas() {
      yield;
    };
  }

  getRootKeyInStore(): string {
    return NOTIFICATION_KEY_IN_STORE;
  }

  getReducers() {
    return navigationReducer;
  }
}

export const NavigationModuleInstance = new NavigationModule();
