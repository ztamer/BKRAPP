import {
  ApiService,
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';

/**
 * AuthService
 * @class AuthService
 */
export class AuthService {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  /**
   * Submit  credentials to authenticate the user
   * @param {string} code
   * @param {string} redirectUrl
   * @returns {Promise}
   */
  login(payload: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.LOGIN,
          payload.requestData,
          {
            queryParams: payload.queryParams,
          },
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((e: any) => {
          reject(e);
        });
    });
  }

  /**
   * Start keycloak login process
   * @param {any} redirectUrl
   * @returns {Promise}
   */
  async startKeycloakLogin() {
    const endpoint = this.applicationContext.getApiConfig().AUTH.RESUME_LOGIN;
    try {
      const startLogin = await this.apiService.invoke(
        this.applicationContext.getApiConfig().AUTH.START_KEYCLOAK_LOGIN,
        {},
      );
      if (this.applicationContext.getChannel() === 'MOB') {
        LoggerService.info('Mobile channel detected ...');
        const resumeLogin = await this.apiService.invoke(
          {
            ...endpoint,
            // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
            url: endpoint.url + startLogin.redirect,
          },
          {},
        );
        return await Promise.resolve(resumeLogin);
      }
      return await Promise.resolve(startLogin);
    } catch (e: any) {
      return Promise.reject(e);
    }
  }

  /**
   * Submit logout
   * @returns {Promise}
   */
  logout() {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().AUTH.LOGOUT,
      {},
    );
  }

  /**
   * confirmPassword step into forgot password process
   * @returns {Promise}
   */
  confirmPassword(requestData: any) {
    return this.continueChallenge(requestData);
  }

  /**
   * updatePassword step into forgot password process
   * @returns {Promise}
   */
  updatePassword(requestData: any) {
    return this.continueChallenge(requestData);
  }

  /**
   * continueChallenge
   * @param {any} requestData
   * @returns {Promise}
   */
  continueChallenge(requestData: any) {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().CHALLENGE.CONTINUE,
      requestData,
    );
  }

  /**
   * forgotPassword
   * @param {any} requestData
   * @returns {Promise}
   */
  forgotPassword(requestData: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.FORGOT_PASSWORD,
          requestData,
        )
        .then((response: any) => {
          resolve({
            key: response?.encryptedKey,
            requestId: response?.requestId,
          });
        })
        .catch((e: any) => {
          reject(e);
        });
    });
  }

  /**
   * getChallengeInfo
   * @param {string} requestId
   * @returns {Promise}
   */
  getChallengeInfo(requestData: any) {
    const { pathVariable, queryParams } = requestData;
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.CHALLENGE_INFO,
          {},
          { pathVariable: pathVariable?.requestId, queryParams },
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((e: any) => {
          reject(e);
        });
    });
  }

  /**
   * getCurrentUserRoleDetails
   * @param {any} requestData
   * @returns {Promise}
   */
  getCurrentUserRoleDetails(requestData: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.REGISTER,
          requestData,
        )
        .then((response: any) => {
          resolve({
            key: response?.encryptedKey,
            requestId: response?.requestId,
          });
        })
        .catch((e: any) => {
          reject(e);
        });
    });
  }

  /**
   * who ami
   * @returns {Promise}
   */
  whoAmi(requestData?: any) {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().AUTH.WHO_AMI,
      {},
      {
        queryParams: requestData
          ? { 'handover-token': requestData.handoverToken }
          : undefined,
      },
    );
  }

  /**
   * Start finger print  login process
   * @param {any} requestData
   * @returns {Promise}
   */
  startFingerPrintLogin(requestData: any) {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().AUTH.FINGER_PRINT.START_LOGIN,
      requestData,
    );
  }

  /**
   * reset Password process
   * @param {any} requestData
   * @returns {Promise}
   */
  resetPassword(requestData: any) {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().PRIVATE.PROFILE.RESET_PASSWORD,
      requestData,
    );
  }

  /**
   * startSignup
   * @param {any} requestData
   * @returns {Promise}
   */
  startSignup(requestData: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.REGISTER,
          requestData,
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((e: any) => {
          reject(e);
        });
    });
  }
}
