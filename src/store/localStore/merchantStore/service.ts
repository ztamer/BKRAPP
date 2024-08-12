import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import {
  EducationalSystem,
  IMerchantType,
  MerchantBranchsDTO,
} from '@/types/schemas/merchant';
import { getTimezone } from '@/helpers/utils';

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

  fetchMerchantList() {
    // prop value: any
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_UNIVERSITIES,
          {},
          {
            headers: {
              Timezone: getTimezone(),
            },
            queryParams: {
              merchantCat: '1', //TODO: get from UI
              pageable: '20', //TODO: get from UI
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
   * Get all merchant Categories
   * @returns {Promise}
   */

  fetchMerchantCategoriesList(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_CATEGORIES,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
          },
        )
        .then((data: IMerchantType[]) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  /**
   * Get all merchant Curriculum
   * @returns {Promise}
   */

  fetchMerchantCurriculumList(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_CURRICULUM,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
            },
          },
        )
        .then((data: EducationalSystem[]) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  /**
   * Get all merchant Curriculum -> school year -> min max tuition fees
   * @param id merchant id
   * @returns {Promise}
   */

  fetchMerchantBranchs({ id }: { id: number }): Promise<MerchantBranchsDTO> {
    const endpoint =
      this.applicationContext.getApiConfig().PUBLIC.MERCHANTS.BRANCH;
    return this.apiService.invoke(
      {
        ...endpoint,
        url: endpoint.url.replace('{id}', id),
      },
      {},
    );
  }
}
