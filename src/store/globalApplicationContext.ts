import {
  ApplicationContext,
  LoaderService,
  handleAppVersionBody,
  LoggerService,
  IApplicationContext,
} from '@platform/rise-frontend-core';
import { APIS } from '@/config/endPoints';
import { getI18n } from 'react-i18next';
import * as AppInfoService from '@/services/appInfo';
import { Platform } from 'react-native';
import {
  SecretQuestionModule,
  CommonModule,
  CustomModule,
  MainModule,
} from '@retail/rise-frontend-state-management';
import { ErrorMsgTypes } from '@/enums/CustomToast';

import _ from 'lodash';
import activeModules from '@/store/modules';
import { showAlertAction } from './localStore/alertStore/action';
import ChallengeHandlersMapping from './challengeHandler/challengeHandlersMapping';
import * as env from '../../env.json';

class GlobalApplicationContext
  extends ApplicationContext
  implements IApplicationContext
{
  globalState = MainModule.GlobalState.getInstance(this, activeModules);

  setCurrentLanguage(language: string): void {
    // Implementation of setCurrentLanguage method
    void getI18n().changeLanguage(language);
  }

  disableError(): any {
    LoggerService.disableAll();
  }

  getApiConfig(): any {
    return APIS;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  handleDeviceInfo(response: any): void {
    const request = {
      endpoint: 'DEVICE_INFO',
      requestData: {
        platform: Platform.OS,
        osVersion: Platform.Version,
        model: AppInfoService.getDeviceModel(),
        modelVersion: AppInfoService.getDeviceModelNumber(),
        deviceId: AppInfoService.getDeviceUUIDAsString(),
        channel: 'MOB',
      },
    };
    this.globalState
      .getStore()
      .dispatch(CustomModule.actions.customApiCall(request));
  }

  getDeviceDataAsString(): any {
    return AppInfoService.getDeviceUUIDAsString();
  }

  handleError(response: any): any {
    LoggerService.log('response Error', response);
    const data = {
      type: ErrorMsgTypes.Error,
      payload: response || { msg: ' error network' },
    };
    this.globalState.getStore().dispatch(showAlertAction(data));
  }

  handleInfo(response: any): any {
    const data = {
      type: ErrorMsgTypes.Info,
      payload: response || { msg: ' error network' },
    };
    this.globalState.getStore().dispatch(showAlertAction(data));
  }

  secretQuestionEnroll(response: any) {
    this.globalState
      .getStore()
      .dispatch(SecretQuestionModule.actions.ShowEnrollSqModalAction(response));
  }

  getChallengeHandlersMapping() {
    return ChallengeHandlersMapping;
  }

  getLoaderService(): any {
    return new LoaderService();
  }

  getChannel(): string {
    return 'MOB';
  }

  getAppVersion() {
    return 'VNYnMlvjxJNY';
  }

  getCurrentLanguage(): string {
    return getI18n().language;
  }

  handleAppVersion(response: handleAppVersionBody) {
    this.globalState
      .getStore()
      .dispatch(CommonModule.actions.commonShowAppVersionModalAction(response));
  }
  // getAppLoader(): boolean {
  //   return
  // }

  stripHtml(html: string): string {
    if (html === null || html === '') {
      return '';
    }
    const newHtml = html.toString();

    return _.replace(newHtml, /(<([^>]+)>)/gi, '');
  }

  /**
   * return Values returned from keyCloak
   * @param currentUrl
   */
  getBodyLogin(currentUrl: string) {
    const forgot = currentUrl.includes('forgot');
    const log = () => console.log('===currentUrl==>', currentUrl);
    const code = this.getUrlParameter(currentUrl, 'code');
    const state = this.getUrlParameter(currentUrl, 'state');
    const redirectPath = this.getUrlParameter(currentUrl, 'redirectPath');
    const sessionState =
      this.getUrlParameter(currentUrl, 'session_state') || null;
    const isDemo = this.getUrlParameter(currentUrl, 'isDemo');
    const requestId = this.getUrlParameter(currentUrl, 'requestId');
    const handoverToken = this.getUrlParameter(currentUrl, 'handover-token');
    return {
      code,
      state,
      sessionState,
      redirectPath,
      forgot,
      isDemo,
      log,
      requestId,
      handoverToken,
    };
  }

  /**
   * return Value of the name based on the redirect url from keyCloak
   * @param urlToCheck
   * @param name
   */
  getUrlParameter(urlToCheck: any, name: any): string {
    if (!urlToCheck) {
      return '';
    }

    if (!name) {
      return '';
    }

    const newName: string = name.replace(/[[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp(`[?&]${newName}=([^&#]*)`);
    const results = regex.exec(urlToCheck as string);
    return results === null ? '' : decodeURIComponent(results[1]);
  }

  getUserAgent(): string {
    return env.MODE === 'QA' ? 'https' : super.getUserAgent();
  }
}

export default new GlobalApplicationContext();
