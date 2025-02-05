import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { FEEDBACK_KEY_IN_STORE } from './constant';
import { feedbackReducer } from './reducer';
import { LookupSaga } from './saga';

class FeedbackModule implements IStateModule {
  getRootKeyInStore(): string {
    return FEEDBACK_KEY_IN_STORE;
  }

  getReducers() {
    return feedbackReducer;
  }

  getSagas() {
    return LookupSaga;
  }
}

export const FeedbackModuleInstance = new FeedbackModule();
