import {
  errorGetActiveLoanRequestAction,
  errorGetCalculatorConfigAction,
  errorInitiatePaymentAction,
  errorMakeNewCardPaymentAction,
  errorPayWithSavedCardAction,
  getLoanDetailsFailed,
  getLoanDetailsSuccessAction,
  getLoansListFailed,
  getLoansListSuccessAction,
  successGetActiveLoanRequestAction,
  successGetCalculatorConfigAction,
  successInitiatePaymentAction,
  successMakeNewCardPaymentAction,
  successPayWithSavedCardAction,
} from '@/store/localStore/loanStore/action';
import {
  GET_ACTIVE_LOAN_REQUEST,
  GET_CALCULATOR_CONFIG_REQUEST,
  GET_LOAN_DETAILS,
  GET_LOANS_LIST,
  INITIATE_LOAN_PAYMENT,
  MAKE_LOAN_PAYMENT_NEW_CARD,
  MAKE_LOAN_PAYMENT_SAVED_CARD,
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
  IGetLoanDetailsRequest,
  IGetLoansPayload,
  ILoanDetails,
  IPaymentResponse,
  IPayWithSavedCardPayload,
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
    });
    yield put(
      successInitiatePaymentAction({
        ...payload,
        sessionId,
      }),
    );
  } catch (e) {
    yield put(errorInitiatePaymentAction(e));
    LoggerService.error(e);
  }
}
function* lancePayment(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const paymentResponse: IPaymentResponse =
      yield loanServices.makeLoanPaymentWithCard(data?.payload);
    yield put(successMakeNewCardPaymentAction(paymentResponse));
  } catch (e) {
    yield put(errorMakeNewCardPaymentAction(e));
    LoggerService.error(e);
  }
}
function* payWithSavedCard({
  payload,
}: SagaPayload<IPayWithSavedCardPayload>): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const htmlResponse: string = yield loanServices.makeLoanPaymentWithToken(
      payload,
    );
    yield put(successPayWithSavedCardAction(htmlResponse));
  } catch (e) {
    yield put(errorPayWithSavedCardAction(e));
    LoggerService.error(e);
  }
}
export function* LoanSagas() {
  yield takeEvery(GET_ACTIVE_LOAN_REQUEST, fetchLoanRequest);
  yield takeEvery(INITIATE_LOAN_PAYMENT, initiatePayment);
  yield takeEvery(MAKE_LOAN_PAYMENT_NEW_CARD, lancePayment);
  yield takeEvery(MAKE_LOAN_PAYMENT_SAVED_CARD, payWithSavedCard);
  yield takeEvery(GET_CALCULATOR_CONFIG_REQUEST, fetchCalculatorConfigSaga);
  yield takeEvery(GET_LOANS_LIST, getLoansListSaga);
  yield takeEvery(GET_LOAN_DETAILS, getLoanDetails);
}
