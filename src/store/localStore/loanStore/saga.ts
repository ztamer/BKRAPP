import {
  errorGetActiveLoanRequestAction,
  errorGetCalculatorConfigAction,
  errorInitiatePaymentAction,
  errorMakeNewCardPaymentAction,
  getEarlySettlementDetailsFailureAction,
  getEarlySettlementDetailsSuccessAction,
  getLoanDetailsFailed,
  getLoanDetailsSuccessAction,
  getLoanSupportingDocsFailedAction,
  getLoanSupportingDocsSuccessAction,
  getLoansListFailed,
  getLoansListSuccessAction,
  successGetActiveLoanRequestAction,
  successGetCalculatorConfigAction,
  successInitiatePaymentAction,
  successMakeNewCardPaymentAction,
} from '@/store/localStore/loanStore/action';
import {
  GET_ACTIVE_LOAN_REQUEST,
  GET_CALCULATOR_CONFIG_REQUEST,
  GET_EARLY_SETTLEMENT_DETAILS,
  GET_LOANS_LIST,
  GET_LOAN_DETAILS,
  GET_LOAN_SUPPORTING_DOCS,
  INITIATE_LOAN_PAYMENT,
  MAKE_LOAN_PAYMENT_NEW_CARD,
} from '@/store/localStore/loanStore/constant';
import { LoanServices } from '@/store/localStore/loanStore/service';
import { Response } from '@/types/schemas/merchant';
import { SagaPayload } from '@/types/schemas/sagaPayload';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  DetailedFinanceRequest,
  IGetEarlySettlementDetails,
  IGetEarlySettlementDetailsResponse,
  IGetLoanDetailsRequest,
  IGetLoanSupportingDocsPayload,
  IGetLoanSupportingDocsResponse,
  IGetLoansPayload,
  ILoanDetails,
  IPaymentPayload,
  IPaymentResponse,
  IStartPaymentSession,
} from './types';

function* getLoansListSaga({
  payload,
}: SagaPayload<IGetLoansPayload>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const response: DetailedFinanceRequest[] = yield loanServices.getLoansList(
      payload,
    );
    yield put(getLoansListSuccessAction(response));
  } catch (e) {
    yield put(getLoansListFailed(e));
    LoggerService.error(e);
  }
}
function* getLoanDetails({
  payload,
}: SagaPayload<IGetLoanDetailsRequest>): Generator<unknown, void, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const response: ILoanDetails = yield loanServices.getLoanDetails(payload);
    yield put(
      getLoanDetailsSuccessAction({
        ...response,
        financeReqId: payload?.id,
      }),
    );
  } catch (e) {
    yield put(getLoanDetailsFailed(e));
    LoggerService.error(e);
  }
}

function* fetchCalculatorConfigSaga(
  action: AnyAction,
): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield loanServices.fetchCalculatorConfig(
      action?.payload as { name: string },
    );

    yield put(successGetCalculatorConfigAction(response));
  } catch (e) {
    yield put(errorGetCalculatorConfigAction(e));
    LoggerService.error(e);
  }
}

function* fetchLoanRequest(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const currentActiveLoan: Response = yield loanServices.fetchActiveLoan(
      data,
    );
    yield put(successGetActiveLoanRequestAction(currentActiveLoan));
  } catch (e) {
    yield put(errorGetActiveLoanRequestAction(e));
    LoggerService.error(e);
  }
}
function* initiatePayment({
  payload,
}: SagaPayload<IStartPaymentSession>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const sessionId: string = yield loanServices.initiateLoanPayment({
      amount: parseFloat(payload?.amount),
      ...(payload?.loanId && { financeRequestId: payload?.loanId }),
    });
    yield put(
      successInitiatePaymentAction({
        ...payload,
        sessionId,
        saveCard: payload?.saveCard,
      }),
    );
  } catch (e) {
    yield put(errorInitiatePaymentAction(e));
    LoggerService.error(e);
  }
}
function* lancePayment({
  payload,
}: SagaPayload<IPaymentPayload>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const paymentResponse: IPaymentResponse =
      yield loanServices.makeLoanPaymentWithCard(payload);
    yield put(successMakeNewCardPaymentAction(paymentResponse));
  } catch (e) {
    yield put(errorMakeNewCardPaymentAction(e));
    LoggerService.error(e);
  }
}
function* getLoanSupportingDocs({
  payload,
}: SagaPayload<IGetLoanSupportingDocsPayload>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const paymentResponse: IGetLoanSupportingDocsResponse =
      yield loanServices.getLoanSupportingDocs(payload);
    yield put(getLoanSupportingDocsSuccessAction(paymentResponse));
  } catch (e) {
    yield put(getLoanSupportingDocsFailedAction(e));
    LoggerService.error(e);
  }
}

function* getEarlySettlementDetails({
  payload,
}: SagaPayload<IGetEarlySettlementDetails>): Generator<unknown, void, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const response: IGetEarlySettlementDetailsResponse =
      yield loanServices.getLoanEarlySettlementDetails(payload);
    yield put(getEarlySettlementDetailsSuccessAction(response));
  } catch (e) {
    yield put(getEarlySettlementDetailsFailureAction(e));
    LoggerService.error(e);
  }
}

export function* LoanSagas() {
  yield takeEvery(GET_ACTIVE_LOAN_REQUEST, fetchLoanRequest);
  yield takeEvery(INITIATE_LOAN_PAYMENT, initiatePayment);
  yield takeEvery(MAKE_LOAN_PAYMENT_NEW_CARD, lancePayment);
  yield takeEvery(GET_CALCULATOR_CONFIG_REQUEST, fetchCalculatorConfigSaga);
  yield takeEvery(GET_LOANS_LIST, getLoansListSaga);
  yield takeEvery(GET_LOAN_DETAILS, getLoanDetails);
  yield takeEvery(GET_LOAN_SUPPORTING_DOCS, getLoanSupportingDocs);
  yield takeEvery(GET_EARLY_SETTLEMENT_DETAILS, getEarlySettlementDetails);
}
