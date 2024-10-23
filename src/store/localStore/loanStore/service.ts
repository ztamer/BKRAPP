import { getTimezone } from '@/helpers/utils';
import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import {
  DetailedFinanceRequest,
  IGetEarlySettlementDetails,
  IGetLoanDetailsRequest,
  IGetLoanSupportingDocsPayload,
  IGetLoanSupportingDocsResponse,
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
   * Get Loan Supporting Docs
   * @returns {Promise}
   */
  getLoanSupportingDocs(
    payload: IGetLoanSupportingDocsPayload,
  ): IGetLoanSupportingDocsResponse {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.LOANS
        .GET_LOAN_SUPPORTING_DOCS;

    return this.apiService.invoke(endpoint, null, {
      queryParams: {
        ...payload,
      },
    });
  }

  getLoanEarlySettlementDetails(
    payload: IGetEarlySettlementDetails,
  ): ILoanDetails {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.LOANS
        .GET_EARLY_SETTLEMENT_DETAILS;

    return this.apiService.invoke(endpoint, null, {
      pathVariable: payload?.cuAccountID,
    });
  }
}
