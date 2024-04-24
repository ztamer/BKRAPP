import {
  CommonModule,
  MainModule,
} from '@retail/rise-frontend-state-management';
import { CoreChallengeHandler } from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import activeModules from '../modules';
import globalApplicationContext from '../globalApplicationContext';

export class FingerPrintChallengeHandler extends CoreChallengeHandler {
  globalState = MainModule.GlobalState.getInstance(
    globalApplicationContext,
    activeModules,
  );

  getSubmitChallengeApiConfig(): any {
    if (this.globalState.getStore().getState().auth.currentUser) {
      return APIS.CHALLENGE.SECURED.BIOMETRIC_VALIDATION;
    }
    return APIS.CHALLENGE.PUBLIC.BIOMETRIC_VALIDATION;
  }

  showChallenge() {
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.startFingerPrintAction(this));
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }
}
