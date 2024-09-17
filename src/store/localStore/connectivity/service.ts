import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';

export class ConnectivityService {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  checkConnectivity() {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().CONNECTIVITY,
      {},
    );
  }
}
