import { ApiService, CoreChallengeHandler } from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import {
  CommonModule,
  MainModule,
} from '@retail/rise-frontend-state-management';
import globalApplicationContext from '@/store/globalApplicationContext';
import activeModules from '@/store/modules';
import { LoaderModule } from '../localStore';
import { hideLoaderAction } from '../localStore/globalLoader/action';
import {
  setFinalLoaderAction,
  toggleOtpModalAction,
} from '../localStore/userIdentityStore/action';

export class OtpChallengeHandler extends CoreChallengeHandler {
  globalState = MainModule.GlobalState.getInstance(
    globalApplicationContext,
    activeModules,
  );

  getSubmitChallengeApiConfig(): any {
    if (this.globalState.getStore().getState().auth.currentUser) {
      return APIS.CHALLENGE.OTP.SECURE;
    }
    return APIS.CHALLENGE.OTP.PUBLIC;
  }

  showChallenge() {
    this.globalState.getStore().dispatch(hideLoaderAction());
    this.globalState.getStore().dispatch(setFinalLoaderAction(false));
    this.globalState.getStore().dispatch(toggleOtpModalAction(true));
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.commonStartOtpChallengeAction(this));
  }

  cancelChallenge() {
    this.globalState.getStore().dispatch(hideLoaderAction());
    this.globalState.getStore().dispatch(toggleOtpModalAction(false));
    this.initialReject(this.initialResponse);
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
  }

  submitChallengeAnswer(answer: any): any {
    this.globalState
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
          this.globalState
            .getStore()
            .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          this.initialResolve(challengeResponse);
          this.globalState.getStore().dispatch(toggleOtpModalAction(false));
        },
        (err: { response: { data: { businessCode: string } } }) => {
          if (
            err?.response?.data?.businessCode === 'OTP.304' ||
            err?.response?.data?.businessCode === 'OTP.302'
          ) {
            this.initialReject(err);
            this.globalState
              .getStore()
              .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
            this.globalState.getStore().dispatch(toggleOtpModalAction(false));
          }
        },
      )
      .finally(() => {
        this.globalState
          .getStore()
          .dispatch(LoaderModule.actions.hideLoaderAction());
      });
  }

  // submit challenge answer with success callback
  customSubmitChallengeAnswer(
    answer: any,
    toggleFinalLoader?: () => void,
    successCallback?: (challengeResponse: any) => void,
    errorCallback?: (err: any) => void,
    disableLoader?: boolean,
  ): any {
    !disableLoader &&
      this.globalState
        .getStore()
        .dispatch(LoaderModule.actions.showLoaderAction());
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.validateChallengeLoader(true));
    toggleFinalLoader && toggleFinalLoader();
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
          this.globalState
            .getStore()
            .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
          this.globalState.getStore().dispatch(toggleOtpModalAction(false));
          successCallback?.(challengeResponse);
        },
        (err: any) => {
          // OTP.304 represent OTP max attempts reached
          // OTP.302 represent OTP already used
          this.globalState.getStore().dispatch(setFinalLoaderAction(false));
          if (
            err?.response?.data?.businessCode === 'OTP.304' ||
            err?.response?.data?.businessCode === 'OTP.302'
          ) {
            this.initialReject(err);

            this.globalState
              .getStore()
              .dispatch(CommonModule.actions.commonStopOtpChallengeAction());
            this.globalState.getStore().dispatch(toggleOtpModalAction(false));
          }
          errorCallback?.(err);
        },
      )
      .finally(() => {
        this.globalState
          .getStore()
          .dispatch(LoaderModule.actions.hideLoaderAction());
        this.globalState
          .getStore()
          .dispatch(CommonModule.actions.validateChallengeLoader(false));
      });
  }
}
