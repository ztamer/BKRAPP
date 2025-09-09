import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import {
  EducationalSystem,
  IMerchantType,
  MerchantBranchDetails,
} from '@/types/schemas/merchant';
import { MerchantListPayload, MerchantListQueryParams } from './types';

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

  fetchFeaturedList(values: any) {
    // prop value: any
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS.FEATURED,
          {},
          {
            queryParams: {
              ...values,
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
   * Get all merchants
   * @returns {Promise}
   */

  fetchMerchantList(
    body: MerchantListPayload,
    queryParams: MerchantListQueryParams,
  ) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_UNIVERSITIES,
          { ...body },
          {
            queryParams: {
              ...queryParams,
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
          {},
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
          {},
          {
            queryParams: {
              ...value,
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
   * Get Merchant Branch details
   * @param id merchant id
   * @returns {Promise}
   */

  fetchMerchantBranchDetails({
    id,
  }: {
    id: number;
  }): Promise<MerchantBranchDetails> {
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

  fetchImage(id: string) {
    const url = this.applicationContext.getApiConfig().PRIVATE.FILE.DOWNLOAD;

    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          url,
          {},
          {
            pathVariable: id,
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

  getAcademicYear() {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().PUBLIC.MERCHANTS.GET_ACADEMIC_YEAR,
      {},
      {},
    );
  }

    fetchMerchantLocations(params: { academicLevel: string }) {
      return new Promise((resolve, reject) => {
        this.apiService
          .invoke(
            this.applicationContext.getApiConfig().PUBLIC.MERCHANTS.MERCHANT_LOCATIONS,
            {},
            {
              queryParams: {
                ...params,
              },
            }
          )
          .then(resolve)
          .catch(reject);
      });
    }


}
