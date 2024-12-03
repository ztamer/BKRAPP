import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { BranchesOptions } from './types';

export class LookupServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  fetchGovernorate(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.LOOKUPS,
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
