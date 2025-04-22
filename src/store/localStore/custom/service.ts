import {
  ApiService,
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
/**
 * Devices core service business
 * @class DevicesService
 */
export class CustomService {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  /**
   * Get Method
   * @returns {Promise}
   */
  customApiCall(key: string, requestData: any, options?: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().CUSTOM[key],
          requestData,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          options,
        )
        .then((data: any) => {
          try {
            resolve(data);
          } catch (error: any) {
            LoggerService.error('Error custom api call ::', error);
            resolve(data);
          }
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }
}
