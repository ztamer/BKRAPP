import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';

export class FeedbackServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  addFeedback(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig()[
            value?.isPublic ? 'PUBLIC' : 'PRIVATE'
          ].FEEDBACK.ADD_FEEDBACK,
          {
            ...value,
          },
          {
            queryParams: {
              processKey: 'FAB_CRM',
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
