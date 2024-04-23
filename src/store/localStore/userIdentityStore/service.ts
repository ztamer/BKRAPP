import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';
import { Document, ErrorResponse } from '@/types/schemas/types';
import { CardObject } from '@/types/schemas/card';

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
  /**
   * POST update profile details
   * @returns {Promise}
   */

  updateProfileDetails(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.PROFILE.UPDATE_PROFILE,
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
          console.log('response updateProfileDetails --', data);
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
  /**
   * GET Saved Cards
   * @returns {Promise}
   */

  getSavedCards(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.CARDS.LIST,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
            pathVariable: value.customerId,
            showLoader: true,
          },
        )
        .then((data: CardObject[]) => {
          console.log('response getSavedCards --', data);
          resolve(data);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
  /**
   * POST Validate with biometric
   * @returns {Promise}
   */

  biometricValidation(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.BIOMETRIC_VALIDATION,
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
          console.log('response biometricValidation --', data);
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

  biometricEnrollStart(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().AUTH.BIOMETRIC_ENROLL_PROCESS
            .START,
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
          console.log('response biometricValidation --', data);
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
          console.log('response biometricValidation --', data);
          resolve(data);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
  /**
   * GET FAQ list
   * @returns {Promise}
   */

  getFaqService() {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(this.applicationContext.getApiConfig().PUBLIC.FAQS.GET_FAQS, {
          headers: {
            Timezone: getTimezone(),
          },
          showLoader: true,
        })
        .then((data: any) => {
          resolve(data.faqDtoList);
        })
        .catch((error: ErrorResponse) => {
          reject(error);
        });
    });
  }
}
