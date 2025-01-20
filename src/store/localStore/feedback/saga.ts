import { AnyAction } from 'redux';
import { getContext, put, takeEvery } from 'redux-saga/effects';
import {
  IApplicationContext,
  LoggerService,
} from '@platform/rise-frontend-core';
import { addFeedbackSuccess, addFeedbackErrorAction } from './action';
import { FeedbackServices } from './service';
import { ADD_FEEDBACK } from './constant';

function* addFeedbackSaga(data: AnyAction): Generator<any, any, any> {
  try {
    const globalApplicationContext = yield getContext('applicationContext');
    const feedbackServices = new FeedbackServices(
      globalApplicationContext as IApplicationContext,
    );
    const response = yield feedbackServices.addFeedback(data.payload);
    yield put(addFeedbackSuccess(response));
  } catch (e) {
    yield put(addFeedbackErrorAction(e));
    LoggerService.error(e);
  }
}

export function* LookupSaga() {
  yield takeEvery(ADD_FEEDBACK, addFeedbackSaga);
}
