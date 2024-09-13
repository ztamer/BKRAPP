import { getTimezone } from '@/helpers/utils';
import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import {
  DetailedFinanceRequest,
  IGetLoanDetailsRequest,
  IGetLoansPayload,
  ILoanDetails,
} from './types';

/**
 * Effects core service business
 * @class LoanServices
 */
export class LoanServices {
  private apiService: ApiService;

  /**
   * EffectsServices constructor
   * @param applicationContext
   */
  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  /**
   * get loan details
   */

  getLoanDetails(payload: IGetLoanDetailsRequest): ILoanDetails {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.LOANS.GET_LOAN_DETAILS;

    return this.apiService.invoke(endpoint, null, {
      queryParams: payload,
    });
  }

  getLoansList(payload: IGetLoansPayload): DetailedFinanceRequest[] {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.LOANS.GET_LOANS_LIST;

    return this.apiService.invoke(endpoint, null, {
      queryParams: payload,
    });
  }

  fetchCalculatorConfig({ name }: { name: string }) {
    const endpoint =
      this.applicationContext.getApiConfig().PUBLIC.MERCHANTS.GET_LOAN_CONFIG;

    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          {
            ...endpoint,
            url: endpoint.url.replace('{name}', name),
          },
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

  /**
   * Get all issued Effects
   * @returns {Promise}
   */

  fetchActiveLoan(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.LOANS.GET_LOAN_REQUEST,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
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
   * INIT payment
   * @returns {Promise}
   */

  initiateLoanPayment(value: any) {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.PAYMENT.INITIATE_PAYMENT;

    return this.apiService.invoke(endpoint, null, {
      queryParams: {
        ...value,
      },
    });
  }
  /**
   * make  payment with new card
   * @returns {Promise}
   */

  makeLoanPaymentWithCard(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.PAYMENT.MAKE_PAYMENT,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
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
   * make  payment with saved card (token)
   * @returns {Promise}
   */

  makeLoanPaymentWithToken(value: any) {
    return new Promise((resolve, reject) => {
      this.apiService
        .invoke(
          this.applicationContext.getApiConfig().PRIVATE.PAYMENT
            .MAKE_TOKEN_PAYMENT,
          {
            ...value,
          },
          {
            headers: {
              Timezone: getTimezone(),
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
