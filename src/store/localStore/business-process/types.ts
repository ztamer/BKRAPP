export type Process = {
  processId: string;
  status: string;
  task: Task;
};
export type Task = {
  processInstanceId: string;
  taskId: string;
  form: FormData;
};

export interface FormData {
  formData?: any;
  formMetaData?: any;
}

export interface BusinessProcessState {
  task: Task | undefined;
  startProcess: Task | undefined;
  startProcessError: any;
  startProcessLoading: boolean;
  getProcessList: Process[] | undefined;
  getProcessListError: any;
  getProcessListLoading: boolean;
  getProcessDetails: Process | undefined;
  getProcessDetailsError: any;
  getProcessDetailsLoading: boolean;
  getProcessTask: Task | undefined;
  getProcessTaskError: any;
  getProcessTaskLoading: boolean;
  getProcessForm: any;
  getProcessFormError: any;
  getProcessFormLoading: boolean;
  continueProcess: Task | undefined;
  getAllProcesses: any;
  getAllProcessesError: any;
  getAllProcessesLoading: boolean;
  continueProcessError: any;
  continueProcessLoading: boolean;
  loading: boolean;
  taskFormByReference: any;
}
