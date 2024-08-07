import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';

export class LookupServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  fetchGovernorate(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.MERCHANTS
            .GET_UNIVERSITIES,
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
}
