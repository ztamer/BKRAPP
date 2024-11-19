import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { NOTIFICATION_KEY_IN_STORE } from './constant';
import { notificationReducer } from './reducer';
import { NotificationSagas } from './saga';

class NotificationModule implements IStateModule {
  getRootKeyInStore(): string {
    return NOTIFICATION_KEY_IN_STORE;
  }

  getReducers() {
    return notificationReducer;
  }

  getSagas() {
    return NotificationSagas;
  }
}

export const NotificationModuleInstance = new NotificationModule();
