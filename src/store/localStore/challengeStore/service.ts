import {
  ApiService,
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';
import { ErrorResponse } from '@/types/schemas/types';

export class ChallengeServices {
  private apiService: ApiService;

  /**
   * EffectsServices constructor
   * @param applicationContext
   */
  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }
  /**
   * POST Validate with biometric
   * @returns {Promise}
   */

  biometricValidation(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().CHALLENGE.SECURED
            .BIOMETRIC_VALIDATION,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
            showLoader: true,
          },
        )
        .then((data: any) => {
          LoggerService.log('response biometricValidation --', data);
          resolve(data);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
  /**
   * POST Start biometric process
   * @returns {Promise}
   */

  biometricEnrollStart() {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.BIOMETRIC_ENROLL_PROCESS
            .START,
          {
            headers: {
              Timezone: getTimezone(),
            },
            showLoader: true,
          },
        )
        .then((data: any) => {
          LoggerService.log('response biometricValidation --', data);
          resolve(data);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
  /**
   * POST Validate biometric process
   * @returns {Promise}
   */

  biometricEnrollValidation(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.BIOMETRIC_ENROLL_PROCESS
            .VALIDATE,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
            showLoader: true,
          },
        )
        .then((data: any) => {
          LoggerService.log('response biometricValidation --', data);
          resolve(data);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
}
