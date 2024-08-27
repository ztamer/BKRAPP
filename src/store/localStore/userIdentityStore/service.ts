import {
  ApiService,
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';
import { Document, ErrorResponse } from '@/types/schemas/types';
import { CardObject } from '@/types/schemas/card';

/**
 * Effects core service business
 * @class UserIdentityServices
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

  fetchOCRToken(value = false) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.VALIFY.GET_VALIFY_TOKEN,
          {},
          {
            queryParams: {
              refresh: value,
            },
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
   * Get Valify Config
   * returns the bundle key and the valify link
   * @returns {Promise}
   */

  fetchValifyConfig() {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.VALIFY
            .GET_VALIFY_CONFIG,
          {},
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

  fetchTermsAndConditionsByName(value: { [key: string]: string }) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.LEGAL_NOTICE
            .TERMS_CONDITIONS_BY_NAME,
          {},
          {
            queryParams: {
              ...value,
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
   * POST upload documents
   * @returns {Promise}
   */

  uploadDocuments(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.DOCUMENT
            .UPLOAD_DOCUMENT,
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
   * GET FETCH documents
   * @returns {Promise}
   */

  documentsListPerUser(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.DOCUMENT
            .FETCH_DOCUMENT_LIST,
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
   * GET documentContent
   * @returns {Promise}
   */

  getDocumentContent(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.DOCUMENT
            .GET_DOCUMENT_CONTENT,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
            queryParams: {
              uuid: value,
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
          LoggerService.log('response updatePassword --', data);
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
          LoggerService.log('response updateProfileDetails --', data);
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
          this.applicationContext.getApiConfig().PRIVATE.CARDS.LIST,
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
          LoggerService.log('response getSavedCards --', data);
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
