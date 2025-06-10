import {
  START_PROCESS,
  START_PROCESS_FAILED,
  START_PROCESS_SUCCESS,
  CLEAR_START_PROCESS,
  GET_PROCESS_LIST,
  GET_PROCESS_LIST_FAILED,
  GET_PROCESS_LIST_SUCCESS,
  CLEAR_GET_PROCESS_LIST,
  GET_PROCESS_DETAILS,
  GET_PROCESS_DETAILS_FAILED,
  GET_PROCESS_DETAILS_SUCCESS,
  CLEAR_GET_PROCESS_DETAILS,
  GET_PROCESS_TASK,
  GET_PROCESS_TASK_FAILED,
  GET_PROCESS_TASK_SUCCESS,
  CLEAR_GET_PROCESS_TASK,
  GET_PROCESS_FORM,
  GET_PROCESS_FORM_FAILED,
  GET_PROCESS_FORM_SUCCESS,
  CLEAR_GET_PROCESS_FORM,
  CLEAR_BUSINESS_PROCESS_STATE,
  CONTINUE_PROCESS,
  CONTINUE_PROCESS_SUCCESS,
  CONTINUE_PROCESS_FAILED,
  CLEAR_CONTINUE_PROCESS,
  CLEAR_TASK,
  GET_ALL_PROCESSES,
  GET_ALL_PROCESSES_SUCCESS,
  GET_ALL_PROCESSES_FAILED,
  CLEAR_GET_ALL_PROCESSES,
  CLEAR_GET_TASK_FORM_BY_REFERENCE,
  GET_TASK_FORM_BY_REFERENCE_FAILED,
  GET_TASK_FORM_BY_REFERENCE,
  GET_TASK_FORM_BY_REFERENCE_SUCCESS,
} from './constants';

import { Process, Task } from './types';

export const startProcessAction = (payload: any) => ({
  type: START_PROCESS,
  payload,
});
export const startProcessSuccessAction = (payload: Task) => ({
  type: START_PROCESS_SUCCESS,
  payload,
});
export const startProcessFailedAction = (payload: any) => ({
  type: START_PROCESS_FAILED,
  payload,
});
export const clearStartProcess = () => ({
  type: CLEAR_START_PROCESS,
});

export const getProcessListAction = (payload: any) => ({
  type: GET_PROCESS_LIST,
  payload,
});
export const getProcessListSuccessAction = (payload: Process[]) => ({
  type: GET_PROCESS_LIST_SUCCESS,
  payload,
});
export const getProcessListFailedAction = (payload: any) => ({
  type: GET_PROCESS_LIST_FAILED,
  payload,
});
export const clearGetProcessList = () => ({
  type: CLEAR_GET_PROCESS_LIST,
});
export const getProcessDetailsAction = (payload: any) => ({
  type: GET_PROCESS_DETAILS,
  payload,
});
export const getProcessDetailsSuccessAction = (payload: Process) => ({
  type: GET_PROCESS_DETAILS_SUCCESS,
  payload,
});
export const getProcessDetailsFailedAction = (payload: any) => ({
  type: GET_PROCESS_DETAILS_FAILED,
  payload,
});
export const clearGetProcessDetails = () => ({
  type: CLEAR_GET_PROCESS_DETAILS,
});
export const getProcessTaskAction = (payload: any) => ({
  type: GET_PROCESS_TASK,
  payload,
});
export const getProcessTaskSuccessAction = (payload: Task) => ({
  type: GET_PROCESS_TASK_SUCCESS,
  payload,
});
export const getProcessTaskFailedAction = (payload: any) => ({
  type: GET_PROCESS_TASK_FAILED,
  payload,
});
export const clearGetProcessTask = () => ({
  type: CLEAR_GET_PROCESS_TASK,
});
export const getProcessFormAction = (payload: any) => ({
  type: GET_PROCESS_FORM,
  payload,
});
export const getProcessFormSuccessAction = (payload: any) => ({
  type: GET_PROCESS_FORM_SUCCESS,
  payload,
});
export const getProcessFormFailedAction = (payload: any) => ({
  type: GET_PROCESS_FORM_FAILED,
  payload,
});
export const clearGetProcessForm = () => ({
  type: CLEAR_GET_PROCESS_FORM,
});

export const continueProcessAction = (payload: any) => ({
  type: CONTINUE_PROCESS,
  payload,
});
export const continueProcessSuccessAction = (payload: Task) => ({
  type: CONTINUE_PROCESS_SUCCESS,
  payload,
});
export const continueProcessFailedAction = (payload: any) => ({
  type: CONTINUE_PROCESS_FAILED,
  payload,
});

export const getAllProcessesAction = (payload: any) => ({
  type: GET_ALL_PROCESSES,
  payload,
});

export const getAllProcessesSuccessAction = (payload: any) => ({
  type: GET_ALL_PROCESSES_SUCCESS,
  payload,
});

export const getAllProcessesFailedAction = (payload: any) => ({
  type: GET_ALL_PROCESSES_FAILED,
  payload,
});

export const getAllProcessesFailedClear = (payload: any) => ({
  type: CLEAR_GET_ALL_PROCESSES,
  payload,
});

export const clearContinueProcess = () => ({
  type: CLEAR_CONTINUE_PROCESS,
});
export const clearTask = () => ({
  type: CLEAR_TASK,
});

export const clearState = () => ({
  type: CLEAR_BUSINESS_PROCESS_STATE,
});

export const getTaskFormByReference = (payload: any) => ({
  type: GET_TASK_FORM_BY_REFERENCE,
  payload,
});

export const getTaskFormByReferenceSuccess = (payload: any) => ({
  type: GET_TASK_FORM_BY_REFERENCE_SUCCESS,
  payload,
});

export const getTaskFormByReferenceFailed = (payload: any) => ({
  type: GET_TASK_FORM_BY_REFERENCE_FAILED,
  payload,
});

export const clearTaskFormByReference = () => ({
  type: CLEAR_GET_TASK_FORM_BY_REFERENCE,
});
