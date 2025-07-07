import { APIS } from '@/config/endPoints';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import * as AppInfoService from '@/services/appInfo';
import {
  ApplicationContext,
  IApplicationContext,
  LoaderService,
  LoggerService,
  handleAppVersionBody,
} from '@platform/rise-frontend-core';
import {
  AuthModule,
  BusinessProcessModule,
  MainModule,
  SecretQuestionModule,
} from '@retail/rise-frontend-state-management';
import { getI18n } from 'react-i18next';
import { Linking, Platform } from 'react-native';
import { Pages } from '@/enums/Pages';
import { getNestedObject, getTimezone, isIOS } from '@/helpers/utils';
import { navigationRef } from '@/navigators/utils';
import activeModules from '@/store/modules';
import _ from 'lodash';
import * as env from '../../env.json';
import ChallengeHandlersMapping from './challengeHandler/challengeHandlersMapping';
import { showAlertAction } from './localStore/alertStore/action';
import { ErrorMessagePayload } from './localStore/alertStore/types';
import { storage } from '@/App';
import { StorageKeys } from '@/enums/StorageKeys';
import { toggleOtpModalAction } from './localStore/userIdentityStore/action';
import { releaseNavigation } from './localStore/navigationStore/action';
import { CustomModule } from './localStore';
import { t } from 'i18next';
import { APP_ANDROID_LINK, APP_IOS_LINK } from '@/helpers/constants';

const ignoredEndpoints = ['/secure/payment/pay'];

class GlobalApplicationContext
  extends ApplicationContext
  implements IApplicationContext
{
  constructor() {
    super();
    this.initializeInterceptor();
  }

  getHeaders() {
    const headers = {
      Timezone: getTimezone(),
    };
    return headers;
  }

  /**
   * added for sending timezone headers in all requests only from one place rather than in every invoke call in services
   * needed to patch platfom core in order to send fab headers
   */
  initializeInterceptor() {
    //@ts-ignore-newt-line
    this.setRequestInterceptor(request => {
      request.headers = {
        ...request.headers,
        ...this.getHeaders(),
      };
    });
  }

  globalState = MainModule.GlobalState.getInstance(this, activeModules);

  private disableOtpChallengeErrorInternal = false;

  get disableOtpChallengeError(): boolean {
    return this.disableOtpChallengeErrorInternal;
  }

  set disableOtpChallengeError(value: boolean) {
    this.disableOtpChallengeErrorInternal = value;
  }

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
    AppInfoService.getDeviceUUIDAsString()
      .then(deviceId => {
        const request = {
          endpoint: 'DEVICE_INFO',
          requestData: {
            platform: Platform.OS,
            osVersion: Platform.Version,
            model: AppInfoService.getDeviceModel(),
            modelVersion: AppInfoService.getDeviceModelNumber(),
            deviceId,
            channel: 'MOB',
          },
        };
        this.globalState
          .getStore()
          .dispatch(CustomModule.actions.customApiCall(request));
      })
      .catch(error => console.error('error handleDeviceInfo: ', error));
  }

  //@ts-ignore-next-line
  async getDeviceDataAsString(): any {
    try {
      return await AppInfoService.getDeviceUUIDAsString();
    } catch (error) {
      console.error('error handleDeviceInfo: ', error);
      return '';
    }
  }

  handleError(response: Record<string, any>): any {
    LoggerService.log('response Error', response);

    if (response?.headers?.['x-appversion-blocked'] === 'true') {
      return;
    }

    const alertStatus = getNestedObject(response, ['status']);
    const businessCode = response?.businessCode;
    const responseMessage = response?.data?.message ?? response?.data?.error;
    const url: string | undefined = response?.config?.url;

    const data: ErrorMessagePayload = {
      status: alertStatus,
      businessCode,
      type: ErrorMsgTypes.Error,
      isBottomSheet: true,
      message: '',
    };

    const isExcludedEndpoint = ignoredEndpoints?.some(endpoint =>
      url?.includes(endpoint),
    );

    if (isExcludedEndpoint) {
      return;
    }

    if (response?.status === 504) {
      data.message = 'Request timeout';
      this.globalState.getStore().dispatch(showAlertAction(data));
      return;
    }

    if (response?.status === 502 || response?.message === 'Network Error') {
      this.globalState.getStore().dispatch(releaseNavigation());
      setTimeout(() => {
        navigationRef.current?.navigate(Pages.NO_NETWORK, {
          fromOnboarding:
            //@ts-ignore-next-line
            navigationRef.current?.getCurrentRoute()?.params?.fromOnboarding,
        });
      }, 500);
      return;
    }

    if (response?.status === 500 && url?.includes('/device/prov')) {
      return;
    }

    if (
      response?.status === 401 &&
      (!url?.includes('/logout') || url?.includes('/login'))
    ) {
      storage.set(StorageKeys.IS_LOGGED_IN, false);

      // logout gives 401
      // this.globalState
      //   .getStore()
      //   .dispatch(AuthModule.actions.authLogoutRequestAction());

      //clear instead
      this.globalState
        .getStore()
        .dispatch(AuthModule.actions.authClearSessionAction());
    }

    if (response?.status === 401) {
      storage.set(StorageKeys.IS_LOGGED_IN, false);
      return;
    }

    if (response?.data && !('remainingAttempts' in (response.data as object))) {
      //if other error (exp.500) hide otp modal to show alert
      this.globalState.getStore().dispatch(toggleOtpModalAction(false));
      //also set BP loading to false
      this.globalState
        .getStore()
        .dispatch(
          BusinessProcessModule.actions.continueProcessFailedAction({}),
        );

      data.message =
        responseMessage || 'Something went wrong, please try again later';
    }

    if (response?.statusCode === 'OTP.300' && this.disableOtpChallengeError) {
      this.disableOtpChallengeError = false;
      return;
    }

    if (businessCode === 'FAB.OTP.1') {
      data.message = responseMessage;
    }

    if (!responseMessage) {
      return;
    }

    //error alert
    this.globalState.getStore().dispatch(showAlertAction(data));
  }

  handleInfo(response: any): any {
    const data: ErrorMessagePayload = {
      type: ErrorMsgTypes.Info,
      message: response || ' Something went wrong, please try again later',
      isBottomSheet: true,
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
    return isIOS ? env.IOS_KEY : env.ANDROID_KEY;
  }

  getCurrentLanguage(): string {
    return getI18n().language;
  }

  handleAppVersion(response: handleAppVersionBody) {
    if (response?.blockedAction) {
      const data: ErrorMessagePayload = {
        type: ErrorMsgTypes.Info,
        title: t('common:app_version_blocked'),
        message: t('common:app_version_blocked_description'),
        disableDismiss: true,
        buttonAction: {
          title: t('common:update_now'),
          action: () => {
            const appLink =
              Platform.OS === 'ios' ? APP_IOS_LINK : APP_ANDROID_LINK;
            Linking.openURL(appLink).catch(err =>
              LoggerService.error('Failed to open app link', err),
            );
          },
        },
      };
      this.globalState.getStore().dispatch(showAlertAction(data));
    }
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
    const log = () => LoggerService.log('===currentUrl==>', currentUrl);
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
}

export default new GlobalApplicationContext();
