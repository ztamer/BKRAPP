import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { CHALLENGE_KEY_IN_STORE } from './constant';
import { challengeReducer } from './reducer';
import { ChallengeSagas } from './saga';

class ChallengeModule implements IStateModule {
  getRootKeyInStore(): string {
    return CHALLENGE_KEY_IN_STORE;
  }

  getReducers() {
    return challengeReducer;
  }

  getSagas() {
    return ChallengeSagas;
  }
}

export const ChallengemoduleInstance = new ChallengeModule();
