import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { Response } from '@/types/schemas/merchant';
import {
  GET_ACTIVE_LOAN_REQUEST,
  GET_CALCULATOR_CONFIG_REQUEST,
  INITIATE_LOAN_PAYMENT,
  GET_LOANS_LIST,
  MAKE_LOAN_PAYMENT_NEW_CARD,
  MAKE_LOAN_PAYMENT_SAVED_CARD,
} from '@/store/localStore/loanStore/constant';
import { LoanServices } from '@/store/localStore/loanStore/service';
import {
  errorGetActiveLoanRequestAction,
  errorInitiatePaymentAction,
  errorMakeNewCardPaymentAction,
  errorMakeOldCardPaymentAction,
  successGetActiveLoanRequestAction,
  successInitiatePaymentAction,
  successMakeNewCardPaymentAction,
  successMakeOldCardPaymentAction,
  successGetCalculatorConfigAction,
  errorGetCalculatorConfigAction,
  getLoansListSuccessAction,
  getLoansListFailed,
} from '@/store/localStore/loanStore/action';
import { LoansRequests } from '@/__mocks__/loans';

function* getLoansListSaga(): Generator<any, any, any> {
  try {
    yield put(getLoansListSuccessAction(LoansRequests));
  } catch (e) {
    yield put(getLoansListFailed(e));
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
function* initiatePayment(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const currentActiveLoan: Response = yield loanServices.initiateLoanPayment(
      data?.payload,
    );
    yield put(successInitiatePaymentAction(currentActiveLoan));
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
    const paymentResponse: Response =
      yield loanServices.makeLoanPaymentWithCard(data?.payload);
    yield put(successMakeNewCardPaymentAction(paymentResponse));
  } catch (e) {
    yield put(errorMakeNewCardPaymentAction(e));
    LoggerService.error(e);
  }
}
function* lanceSavedCardPayment(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const loanServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const currentActiveLoan: Response =
      yield loanServices.makeLoanPaymentWithToken(data);
    yield put(successMakeOldCardPaymentAction(currentActiveLoan));
  } catch (e) {
    yield put(errorMakeOldCardPaymentAction(e));
    LoggerService.error(e);
  }
}
export function* LoanSagas() {
  yield takeEvery(GET_ACTIVE_LOAN_REQUEST, fetchLoanRequest);
  yield takeEvery(INITIATE_LOAN_PAYMENT, initiatePayment);
  yield takeEvery(MAKE_LOAN_PAYMENT_NEW_CARD, lancePayment);
  yield takeEvery(MAKE_LOAN_PAYMENT_SAVED_CARD, lanceSavedCardPayment);
  yield takeEvery(GET_CALCULATOR_CONFIG_REQUEST, fetchCalculatorConfigSaga);
  yield takeEvery(GET_LOANS_LIST, getLoansListSaga);
}
