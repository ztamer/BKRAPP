import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { ResetPasswordPayload, ResumeResetPassPayload } from './types';

export class AuthLocalServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  startResetPassword(values: ResetPasswordPayload) {
    // prop value: any
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.AUTH
            .RESET_USER_PASSWORD,
          { ...values },
        )
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  }

  resumeResetPassword(values: ResumeResetPassPayload) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PUBLIC.AUTH
            .RESUME_RESET_PASSWORD,
          { ...values },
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
