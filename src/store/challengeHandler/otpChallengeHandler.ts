import { ApiService, CoreChallengeHandler } from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import {
  CommonModule,
  MainModule,
} from '@retail/rise-frontend-state-management';
import globalApplicationContext from '@/store/globalApplicationContext';
import activeModules from '@/store/modules';

export class OtpChallengeHandler extends CoreChallengeHandler {
  globalState = MainModule.GlobalState.getInstance(
    globalApplicationContext,
    activeModules,
  );

  getSubmitChallengeApiConfig(): any {
    if (this.globalState.getStore().getState().auth.currentUser) {
      return APIS.CHALLENGE.SECURED.VALIDATE_OTP;
    }
    return APIS.CHALLENGE.PUBLIC.VALIDATE_OTP;
  }

  showChallenge() {
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.commonStartOtpChallengeAction(this));
  }

  cancelChallenge() {
    this.initialReject(this.initialResponse);
  }

  submitChallengeAnswer(answer: any): any {
    new ApiService(this.applicationContext)
      .invoke(this.getSubmitChallengeApiConfig(), {
        response: answer,
        requestId: this.initialResponse.requestId,
        encryptionKey: this.initialResponse.encryptionKey,
        uuid: this.initialResponse?.uuid,
      })
      .then(
        (challengeResponse: any) => {
          console.log('challengeResponse ----', challengeResponse);
          this.globalState
            .getStore()
            .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          this.initialResolve(challengeResponse);
        },
        (err: { response: { data: { businessCode: string } } }) => {
          if (err?.response?.data.businessCode !== 'OTP.302') {
            this.initialReject(err);
          }
          if (err?.response?.data.businessCode === 'OTP.304') {
            this.globalState
              .getStore()
              .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          }
          if (err?.response?.data.businessCode === 'OTP.305') {
            this.globalState
              .getStore()
              .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          }
        },
      );
  }
}
