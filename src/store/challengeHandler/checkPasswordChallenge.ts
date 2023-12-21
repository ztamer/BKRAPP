import { CoreChallengeHandler } from 'rise-frontend-core';
import { APIS } from '@/config/endPoints';
import globalState from '@/store';
import { CommonModule } from 'rise-frontend-state-management';

export class CheckPasswordChallengeHandler extends CoreChallengeHandler {
  getSubmitChallengeApiConfig(): any {
    return APIS.CHALLENGE.CHECK_PASSWORD;
  }

  showChallenge() {
    globalState
      .getStore()
      .dispatch(
        CommonModule.actions.commonStartCheckPasswordChallengeAction(this),
      );
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }
}
