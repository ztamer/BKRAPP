import produce from 'immer';
import { AnyAction } from 'redux';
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
  GET_ALL_PROCESSES,
  GET_ALL_PROCESSES_SUCCESS,
  GET_ALL_PROCESSES_FAILED,
  CLEAR_GET_ALL_PROCESSES,
  CLEAR_CONTINUE_PROCESS,
  CLEAR_TASK,
  GET_TASK_FORM_BY_REFERENCE,
  GET_TASK_FORM_BY_REFERENCE_SUCCESS,
  GET_TASK_FORM_BY_REFERENCE_FAILED,
  CLEAR_GET_TASK_FORM_BY_REFERENCE,
} from './constants';
import { BusinessProcessState } from './types';

export const initialState: BusinessProcessState = {
  task: undefined,
  startProcess: undefined,
  startProcessError: undefined,
  startProcessLoading: false,
  getProcessList: undefined,
  getProcessListError: undefined,
  getProcessListLoading: false,
  getProcessDetails: undefined,
  getProcessDetailsError: undefined,
  getProcessDetailsLoading: false,
  getProcessTask: undefined,
  getProcessTaskError: undefined,
  getProcessTaskLoading: false,
  getProcessForm: undefined,
  getProcessFormError: undefined,
  getProcessFormLoading: false,
  continueProcess: undefined,
  continueProcessError: undefined,
  continueProcessLoading: false,
  getAllProcesses: undefined,
  getAllProcessesError: undefined,
  getAllProcessesLoading: false,
  loading: false,
  taskFormByReference: undefined,
};
export const businessProcessReducer = produce(
  (state = initialState, action: AnyAction = { type: '' }) => {
    switch (action.type) {
      case START_PROCESS:
        return {
          ...state,
          startProcessLoading: true,
          loading: true,
        };
      case GET_PROCESS_LIST:
        return {
          ...state,
          getProcessListLoading: true,
          loading: true,
        };
      case GET_PROCESS_DETAILS:
        return {
          ...state,
          getProcessDetailsLoading: true,
          loading: true,
        };
      case GET_PROCESS_TASK:
        return {
          ...state,
          getProcessTaskLoading: true,
          loading: true,
        };
      case GET_PROCESS_FORM:
        return {
          ...state,
          getProcessFormLoading: true,
          loading: true,
        };
      case CONTINUE_PROCESS:
        return {
          ...state,
          continueProcessLoading: true,
          loading: true,
        };
      case GET_ALL_PROCESSES:
        return {
          ...state,
          getAllProcessesLoading: true,
          loading: true,
        };
      case GET_ALL_PROCESSES_SUCCESS:
        return {
          ...state,
          getAllProcesses: action.payload,
          getAllProcessesLoading: false,
          loading: false,
        };
      case GET_ALL_PROCESSES_FAILED:
        return {
          ...state,
          getAllProcessesLoading: false,
          getAllProcessesError: action.payload,
          loading: false,
        };
      case CLEAR_GET_ALL_PROCESSES:
        return {
          ...state,
          getAllProcesses: initialState.getAllProcesses,
          getAllProcessesLoading: initialState.getAllProcessesLoading,
          getAllProcessesError: initialState.getAllProcessesError,
        };
      case START_PROCESS_SUCCESS:
        return {
          ...state,
          startProcess: action.payload,
          task: action.payload,
          startProcessLoading: false,
          loading: false,
        };
      case GET_PROCESS_LIST_SUCCESS:
        return {
          ...state,
          getProcessList: action.payload,
          getProcessListLoading: false,
          loading: false,
        };
      case GET_PROCESS_DETAILS_SUCCESS:
        return {
          ...state,
          getProcessDetails: action.payload,
          getProcessDetailsLoading: false,
          loading: false,
        };
      case GET_PROCESS_TASK_SUCCESS:
        return {
          ...state,
          getProcessTask: action.payload,
          task: action.payload,
          getProcessTaskLoading: false,
          loading: false,
        };
      case GET_PROCESS_FORM_SUCCESS:
        return {
          ...state,
          getProcessForm: action.payload,
          task: action.payload,
          getProcessFormLoading: false,
          loading: false,
        };
      case CONTINUE_PROCESS_SUCCESS:
        return {
          ...state,
          continueProcess: action.payload,
          task: action.payload,
          continueProcessLoading: false,
          loading: false,
        };
      case START_PROCESS_FAILED:
        return {
          ...state,
          startProcessLoading: false,
          startProcessError: action.payload,
          loading: false,
        };
      case GET_PROCESS_LIST_FAILED:
        return {
          ...state,
          getProcessListLoading: false,
          getProcessListError: action.payload,
          loading: false,
        };
      case GET_PROCESS_DETAILS_FAILED:
        return {
          ...state,
          getProcessDetailsLoading: false,
          getProcessDetailsError: action.payload,
          loading: false,
        };
      case GET_PROCESS_TASK_FAILED:
        return {
          ...state,
          getProcessTaskLoading: false,
          getProcessTaskError: action.payload,
          loading: false,
        };
      case GET_PROCESS_FORM_FAILED:
        return {
          ...state,
          getProcessFormLoading: false,
          getProcessFormError: action.payload,
          loading: false,
        };
      case CONTINUE_PROCESS_FAILED:
        return {
          ...state,
          continueProcessLoading: false,
          continueProcessError: action.payload,
          loading: false,
        };
      case CLEAR_START_PROCESS:
        return {
          ...state,
          startProcess: initialState.startProcess,
          startProcessLoading: initialState.startProcessLoading,
          startProcessError: initialState.startProcessError,
        };
      case CLEAR_GET_PROCESS_LIST:
        return {
          ...state,
          getProcessList: initialState.getProcessList,
          getProcessListLoading: initialState.getProcessListLoading,
          getProcessListError: initialState.getProcessListError,
        };
      case CLEAR_GET_PROCESS_DETAILS:
        return {
          ...state,
          getProcessDetails: initialState.getProcessDetails,
          getProcessDetailsLoading: initialState.getProcessDetailsLoading,
          getProcessDetailsError: initialState.getProcessDetailsError,
        };
      case CLEAR_GET_PROCESS_TASK:
        return {
          ...state,
          getProcessTask: initialState.getProcessTask,
          getProcessTaskLoading: initialState.getProcessTaskLoading,
          getProcessTaskError: initialState.getProcessTaskError,
        };
      case CLEAR_GET_PROCESS_FORM:
        return {
          ...state,
          getProcessForm: initialState.getProcessForm,
          getProcessFormLoading: initialState.getProcessFormLoading,
          getProcessFormError: initialState.getProcessFormError,
        };
      case CLEAR_CONTINUE_PROCESS:
        return {
          ...state,
          continueProcess: initialState.continueProcess,
          continueProcessLoading: initialState.continueProcessLoading,
          continueProcessError: initialState.continueProcessError,
        };
      case CLEAR_TASK:
        return {
          ...state,
          task: initialState.task,
        };
      case CLEAR_BUSINESS_PROCESS_STATE:
        return {
          ...initialState,
        };

      case GET_TASK_FORM_BY_REFERENCE:
        return {
          ...state,
          loading: true,
        };
      case GET_TASK_FORM_BY_REFERENCE_SUCCESS:
        return {
          ...state,
          taskFormByReference: action.payload,
          task: action.payload,
          loading: false,
        };
      case GET_TASK_FORM_BY_REFERENCE_FAILED:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_GET_TASK_FORM_BY_REFERENCE:
        return {
          ...state,
          taskFormByReference: initialState.taskFormByReference,
        };

      default:
        return {
          ...state,
        };
    }
  },
);
