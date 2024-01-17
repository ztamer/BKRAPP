import { CoreChallengeHandler } from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import {
  CommonModule,
  MainModule,
} from '@retail/rise-frontend-state-management';
import globalApplicationContext from '@/store/globalApplicationContext';
import activeModules from '@/store/modules';

export class SecretQuestionChallengeHandler extends CoreChallengeHandler {
  globalState = MainModule.GlobalState.getInstance(
    globalApplicationContext,
    activeModules,
  );

  getSubmitChallengeApiConfig(): any {
    return APIS.CHALLENGE.SEQ;
  }

  showChallenge() {
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.commonStartSqChallengeAction(this));
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }
}
