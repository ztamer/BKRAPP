import { CoreChallengeHandler } from 'rise-frontend-core';
import { APIS } from '@/config/endPoints';
import globalState from '@/store';
import { CommonModule } from 'rise-frontend-state-management';

export class SecretQuestionChallengeHandler extends CoreChallengeHandler {
  getSubmitChallengeApiConfig(): any {
    return APIS.CHALLENGE.SEQ;
  }

  showChallenge() {
    globalState
      .getStore()
      .dispatch(CommonModule.actions.commonStartSqChallengeAction(this));
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }
}
