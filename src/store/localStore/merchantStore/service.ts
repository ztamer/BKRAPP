import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';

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
   * Get all merchants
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
          resolve(data?.content);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
}
