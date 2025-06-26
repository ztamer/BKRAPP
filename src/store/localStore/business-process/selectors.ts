import { BUSINESS_PROCESS_KEY_IN_STORE } from './constants';

export const startProcessSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.startProcess;
export const startProcessErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.startProcessError;
export const startProcessLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.startProcessLoading;

export const getProcessListSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessList;
export const getProcessListErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessListError;
export const getProcessListLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessListLoading;

export const getProcessDetailsSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessDetails;
export const getProcessDetailsErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessDetailsError;
export const getProcessDetailsLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessDetailsLoading;

export const getProcessTaskSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessTask;
export const getProcessTaskErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessTaskError;
export const getProcessTaskLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessTaskLoading;

export const getProcessFormSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessForm;
export const getProcessFormErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessFormError;
export const getProcessFormLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getProcessFormLoading;

export const continueProcessSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.continueProcess;
export const continueProcessErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.continueProcessError;
export const continueProcessLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.continueProcessLoading;

export const getAllProcessesSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getAllProcesses;
export const getAllProcessesErrorSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getAllProcessesError;
export const getAllProcessesLoadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.getAllProcessesLoading;

export const taskSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.task;
export const loadingSelector = (state: any) =>
  state[BUSINESS_PROCESS_KEY_IN_STORE]?.loading;
