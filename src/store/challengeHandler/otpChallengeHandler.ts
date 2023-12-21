import { ApiService, CoreChallengeHandler } from 'rise-frontend-core';
import { APIS } from '@/config/endPoints';
import globalState from '@/store';
import { CommonModule } from 'rise-frontend-state-management';

export class OtpChallengeHandler extends CoreChallengeHandler {
  getSubmitChallengeApiConfig(): any {
    return APIS.CHALLENGE.OTP;
  }

  showChallenge() {
    globalState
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
          globalState
            .getStore()
            .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          this.initialResolve(challengeResponse);
        },
        (err: { response: { data: { businessCode: string } } }) => {
          if (err?.response?.data.businessCode !== 'OTP.302') {
            this.initialReject(err);
          }
          if (err?.response?.data.businessCode === 'OTP.304') {
            globalState
              .getStore()
              .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          }
          if (err?.response?.data.businessCode === 'OTP.305') {
            // globalState
            //   .getStore()
            //   .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          }
        },
      );
  }
}
