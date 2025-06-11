/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { takeEvery, put, getContext } from 'redux-saga/effects';
import {
  START_PROCESS,
  GET_PROCESS_LIST,
  CONTINUE_PROCESS,
  GET_PROCESS_DETAILS,
  GET_PROCESS_TASK,
  GET_PROCESS_FORM,
  GET_ALL_PROCESSES,
  GET_TASK_FORM_BY_REFERENCE,
} from './constants';
import {
  startProcessSuccessAction,
  startProcessFailedAction,
  getProcessListSuccessAction,
  getProcessListFailedAction,
  getProcessDetailsFailedAction,
  getProcessDetailsSuccessAction,
  getProcessTaskFailedAction,
  getProcessTaskSuccessAction,
  getProcessFormSuccessAction,
  getProcessFormFailedAction,
  continueProcessSuccessAction,
  continueProcessFailedAction,
  getAllProcessesSuccessAction,
  getAllProcessesFailedAction,
  getTaskFormByReferenceSuccess,
  getTaskFormByReferenceFailed,
} from './actions';
import * as types from './types';
import { BusinessProcessService } from './service';
import { IApplicationContext } from '@platform/rise-frontend-core';

function* startProcessSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const task = yield businessProcessService.startProcess(requestData.payload);
    yield put(startProcessSuccessAction(task));
  } catch (e) {
    yield put(startProcessFailedAction(e));
  }
}

function* getProcessListSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const list: types.Process[] = yield businessProcessService.getProcessList(
      requestData.payload,
    );
    yield put(getProcessListSuccessAction(list));
  } catch (e) {
    yield put(getProcessListFailedAction(e));
  }
}

function* getProcessDetailsSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const processes: types.Process =
      yield businessProcessService.getProcessDetails(requestData.payload);
    yield put(getProcessDetailsSuccessAction(processes));
  } catch (e) {
    yield put(getProcessDetailsFailedAction(e));
  }
}

function* getProcessTaskSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const task = yield businessProcessService.getProcessTask(
      requestData.payload,
    );
    yield put(getProcessTaskSuccessAction(task));
  } catch (e) {
    yield put(getProcessTaskFailedAction(e));
  }
}

function* getProcessFormSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const form: any = yield businessProcessService.getProcessForm(
      requestData.payload,
    );

    yield put(getProcessFormSuccessAction(form));
  } catch (e) {
    yield put(getProcessFormFailedAction(e));
  }
}

function* continueProcessSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const task = yield businessProcessService.continueProcess(
      requestData.payload,
    );

    yield put(continueProcessSuccessAction(task));
  } catch (e) {
    yield put(continueProcessFailedAction(e));
  }
}

function* getAllProcessesSaga(requestData: any): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const allProcesses = yield businessProcessService.getAllProcesses(
      requestData.payload,
    );
    yield put(getAllProcessesSuccessAction(allProcesses));
  } catch (e) {
    yield put(getAllProcessesFailedAction(e));
  }
}

function* getTaskFormByReferenceSaga(
  requestData: any,
): Generator<any, any, any> {
  try {
    const globalApplicationContext: IApplicationContext = yield getContext(
      'applicationContext',
    );
    const businessProcessService = new BusinessProcessService(
      globalApplicationContext,
    );
    const form = yield businessProcessService.getTaskFormByReference(
      requestData.payload,
    );
    yield put(getTaskFormByReferenceSuccess(form));
  } catch (e) {
    yield put(getTaskFormByReferenceFailed(e));
  }
}

export function* businessProcessSagas() {
  yield takeEvery(GET_ALL_PROCESSES, getAllProcessesSaga);
  yield takeEvery(START_PROCESS, startProcessSaga);
  yield takeEvery(GET_PROCESS_LIST, getProcessListSaga);
  yield takeEvery(GET_PROCESS_DETAILS, getProcessDetailsSaga);
  yield takeEvery(GET_PROCESS_TASK, getProcessTaskSaga);
  yield takeEvery(GET_PROCESS_FORM, getProcessFormSaga);
  yield takeEvery(CONTINUE_PROCESS, continueProcessSaga);
  yield takeEvery(GET_TASK_FORM_BY_REFERENCE, getTaskFormByReferenceSaga);
}
