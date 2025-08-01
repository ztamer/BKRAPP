import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { BranchesOptions } from './types';
import { LookupParams, LookupResponse } from '@/types/schemas/lookups';

export class LookupServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  defaultLookupFetch(
    queryParams: LookupParams,
  ): Promise<LookupResponse | undefined> {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.LOOKUPS,
          {},
          {
            queryParams: { ...queryParams },
          },
        )
        .then((data: LookupResponse) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  fetchGovernorate(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.LOOKUPS_EAGER,
          {},
          {
            queryParams: { ...value },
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

  fetchFilteredGovernorate() {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.FILTERED_CITITES,
          {},
          {},
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  fetchOffers() {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(this.applicationContext.getApiConfig().PUBLIC.OFFERS, {})
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  fetchBranches(options?: BranchesOptions) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.BRANCHES.GET_BRANCHES,
          { ...options },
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
