import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { UNIVERSITY_DATA } from '@/__mocks__/simulator';

/**
 * Effects core service business
 * @class MerchantServices
 */
export class MerchantServices {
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

  fetchMerchantList(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_UNIVERSITIES,
          {
            ...value,
          },
        )
        .then((data: any) => {
          if (typeof data === 'string') {
            resolve(UNIVERSITY_DATA);
          } else {
            resolve(data);
          }
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
}
