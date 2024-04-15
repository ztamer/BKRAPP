import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';
import { Document } from '@/types/schemas/types';

/**
 * Effects core service business
 * @class LoanServices
 */
export class UserIdentityServices {
  private apiService: ApiService;

  /**
   * EffectsServices constructor
   * @param applicationContext
   */
  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  /**
   * Get all issued Effects
   * @returns {Promise}
   */

  fetchOCRToken(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.VALIFY.GET_VALIFY_TOKEN,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
          },
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
  /**
   * Get terms & conditions
   * @returns {Promise}
   */

  fetchTermsAndConditions(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.LEGAL_NOTICE
            .TERMS_CONDITIONS,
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
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
  /**
   * POST upload documents
   * @returns {Promise}
   */

  uploadDocuments(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.DOCUMENT.UPLOAD,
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
        .then((data: Document) => {
          console.log('response upload --', data);
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
  /**
   * POST update password
   * @returns {Promise}
   */

  updatePassword(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.PROFILE
            .UPDATE_PASSWORD,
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
          console.log('response updatePassword --', data);
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
}
