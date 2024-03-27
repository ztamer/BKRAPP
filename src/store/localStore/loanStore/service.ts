import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { getTimezone } from '@/helpers/utils';

/**
 * Effects core service business
 * @class LoanServices
 */
export class LoanServices {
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

  fetchActiveLoan(value: any) {
    console.log('fetchActiveLoan- --', value);
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.LOANS.GET_LOAN_REQUEST,
          {
            ...value,
          },
          {
            queryParams: value.payload,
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
}
