import { CommonModule } from '@retail/rise-frontend-state-management';
import { ApiService, CoreChallengeHandler } from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import globalApplicationContext from '../globalApplicationContext';
import { LoaderModule } from '../localStore';
import { stopLocalFingerPrintAction } from '../localStore/authLocalStore/action';

export class FingerPrintChallengeHandler extends CoreChallengeHandler {
  getSubmitChallengeApiConfig(): any {
    if (
      globalApplicationContext.globalState.getStore().getState().auth
        .currentUser
    ) {
      return APIS.CHALLENGE.FINGER_PRINT.SECURE;
    }
    return APIS.CHALLENGE.FINGER_PRINT.PUBLIC;
  }

  showChallenge() {
    globalApplicationContext.globalState
      .getStore()
      .dispatch(CommonModule.actions.startFingerPrintAction(this));
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }

  submitChallengeAnswer(answer: any): any {
    globalApplicationContext.globalState
      .getStore()
      .dispatch(LoaderModule.actions.showLoaderAction());
    new ApiService(this.applicationContext)
      .invoke(this.getSubmitChallengeApiConfig(), {
        response: answer,
        requestId: this.initialResponse.requestId,
        encryptionKey: this.initialResponse.encryptionKey,
        uuid: this.initialResponse?.uuid,
      })
      .then(
        (challengeResponse: any) => {
          this.initialResolve(challengeResponse);
          globalApplicationContext.globalState
            .getStore()
            .dispatch(CommonModule.actions.stopFingerPrintAction());
        },
        (err: { response: { data: { businessCode: string } } }) => {
          this.initialReject(err);
          globalApplicationContext.globalState
            .getStore()
            .dispatch(CommonModule.actions.stopFingerPrintAction());
        },
      )
      .finally(() => {
        globalApplicationContext.globalState
          .getStore()
          .dispatch(stopLocalFingerPrintAction());
        globalApplicationContext.globalState
          .getStore()
          .dispatch(LoaderModule.actions.hideLoaderAction());
      });
  }
}
