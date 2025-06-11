import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';

/**
 * BusinessProcess core service business
 * @class BusinessProcessService
 */
export class BusinessProcessService {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  getAllProcesses(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.All_PROCESSES[
            mode
          ],
          requestData.request,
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
   * Start new process
   * @param {any}requestData
   * @returns {Promise}
   */
  startProcess(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.START[mode],
          requestData.request,
          {
            queryParams: { processKey: requestData.processKey },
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
   * Get process Details
   * @param {any}requestData
   * @returns {Promise}
   */
  getProcessDetails(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      const { id } = requestData;
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.DETAILS[mode],
          {},
          { pathVariable: id },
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
   * Get process task
   * @param {any}requestData
   * @returns {Promise}
   */
  getProcessTask(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    const { taskId, processId, applicationReference } = requestData;
    return new Promise((resolve, reject) => {
      if (!taskId) {
        resolve({
          formData: {},
          processInstanceId: processId,
          referenceNumber: applicationReference,
          state: 'PROCESSING',
        });
        return;
      }
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.TASK[mode],
          {},
          { pathVariable: taskId },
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
   * Get process form
   * @param {any}requestData
   * @returns {Promise}
   */
  getProcessForm(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.FORM[mode],
          {},
          { queryParams: requestData },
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
   * Get process list
   * @param {any}requestData
   * @returns {Promise}
   */
  getProcessList(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.LIST[mode],
          {},
          { queryParams: requestData },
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
   * Continue process
   * @param {any} requestData
   * @returns {Promise}
   */
  continueProcess(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      const { request } = requestData;
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS.CONTINUE[
            mode
          ],
          request,
          {
            pathVariable: requestData?.pathVariable,
            queryParams: requestData?.queryParams,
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

  getTaskFormByReference(requestData: any): Promise<any> {
    let mode: string;
    if (requestData.mode) {
      mode = requestData.mode;
    } else {
      mode = this.applicationContext.getIsLoggedIn() ? 'SECURE' : 'PUBLIC';
    }
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().BUSINESS_PROCESS
            .TASK_FORM_BY_REFERENCE[mode],
          { ...requestData?.requestData },
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          { ...requestData?.options },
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
