import { IStateModule } from 'rise-frontend-state-management/lib/main/types';
import { ONBOARDING_PROCESS_KEY_IN_STORE } from './constant';
import { OnboardingProcessReducer } from './reducer';
import { OnboardingProcessSagas } from './saga';

class OnboardingProcessModule implements IStateModule {
  getRootKeyInStore(): string {
    return ONBOARDING_PROCESS_KEY_IN_STORE;
  }

  getReducers() {
    return OnboardingProcessReducer;
  }

  getSagas() {
    return OnboardingProcessSagas;
  }
}

export const OnboardingProcessModuleInstance = new OnboardingProcessModule();
