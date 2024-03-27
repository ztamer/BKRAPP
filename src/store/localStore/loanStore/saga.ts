import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { Response } from '@/types/schemas/merchant';
import { GET_ACTIVE_LOAN_REQUEST } from '@/store/localStore/loanStore/constant';
import { LoanServices } from '@/store/localStore/loanStore/service';
import {
  errorGetActiveLoanRequestAction,
  successGetActiveLoanRequestAction,
} from '@/store/localStore/loanStore/action';

function* fetchLoanRequest(data: AnyAction): Generator<any, any, any> {
  console.log('DATA ---', data);
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const merchantServices = new LoanServices(
      globalApplicationContext as IApplicationContext,
    );
    const currentActiveLoan: Response = yield merchantServices.fetchActiveLoan(
      data,
    );
    console.log('Response LOAN ', currentActiveLoan);
    yield put(successGetActiveLoanRequestAction(currentActiveLoan));
  } catch (e) {
    yield put(errorGetActiveLoanRequestAction(e));
    LoggerService.error(e);
  }
}
export function* LoanSagas() {
  yield takeEvery(GET_ACTIVE_LOAN_REQUEST, fetchLoanRequest);
}
