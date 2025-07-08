import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { UpdateProccessVariablesPayload } from './types';
// import { getTimezone } from '@/helpers/utils';

/**
 * business process custom fab functionnalities service
 * @class BusinessProcessService
 */
export class BusinessProcessService {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  /**
   * Get active onboarding (get form or get response of start if you have ongoing process)
   * @returns {Promise}
   */
  getActiveOnboarding(mode: 'PUBLIC' | 'SECURE') {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().BUSINESS_PROCESS.ACTIVE_ONBOARDING[
        mode
      ],
      {},
    );
  }

  /**
   * Get if this device  with deviceId has an active onboarding
   * @returns {Promise}
   */
  getIsUserDevice() {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().BUSINESS_PROCESS.IS_USER_DEVICE,
      {},
    );
  }

  getIsCustomerBlocked() {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().BUSINESS_PROCESS
        .IS_CUSTOMER_BLOCKED,
      {},
    );
  }

  updateProcessVariables(payload: UpdateProccessVariablesPayload) {
    return this.apiService.invoke(
      this.applicationContext.getApiConfig().BUSINESS_PROCESS.UPDATE_VARIABLES,
      { ...payload },
    );
  }
}
