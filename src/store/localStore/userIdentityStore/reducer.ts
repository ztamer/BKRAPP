import produce from 'immer';
import { AnyAction } from 'redux';

import {
  CLEAR_OTP_DATA,
  CLEAR_USER_DATA,
  DISABLE_CHANGE_RECIPIENT,
  FETCH_DOCUMENT,
  FETCH_DOCUMENT_ERROR,
  FETCH_DOCUMENT_SUCCESS,
  GET_DOCUMENT_BY_ID,
  GET_DOCUMENT_BY_ID_ERROR,
  GET_DOCUMENT_BY_ID_SUCCESS,
  GET_FAQS,
  GET_FAQS_ERROR,
  GET_FAQS_SUCCESS,
  GET_TERMS_CONDITIONS,
  GET_TERMS_CONDITIONS_BY_NAME,
  GET_TERMS_CONDITIONS_BY_NAME_ERROR,
  GET_TERMS_CONDITIONS_BY_NAME_SUCCESS,
  GET_TERMS_CONDITIONS_ERROR,
  GET_TERMS_CONDITIONS_SUCCESS,
  GET_TOKEN,
  GET_TOKEN_ERROR,
  GET_TOKEN_SUCCESS,
  GET_VALIFY_CONFIG,
  GET_VALIFY_CONFIG_ERROR,
  GET_VALIFY_CONFIG_SUCCESS,
  PROCESS_STEP,
  SCAN,
  SCAN_ERROR,
  SCAN_SUCCESS,
  SET_FINAL_LOADER,
  SET_OTP_EMAIL,
  SET_OTP_PHONE,
  SET_OTP_TYPE,
  SET_TASK_DATA_TO_BE_SUBMITTED,
  TOGGLE_OTP_MODAL,
  UPDATE_PASSWORD,
  UPDATE_PASSWORD_ERROR,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PROFILE,
  UPDATE_PROFILE_ERROR,
  UPDATE_PROFILE_SUCCESS,
  UPLOAD_DOCUMENT,
  UPLOAD_DOCUMENT_ERROR,
  UPLOAD_DOCUMENT_SUCCESS,
} from './constant';

const initialState = {
  token: null,
  loading: false,
  error: null,
  userData: null,
  currentStep: null,
  termsAndConditions: null,
  documentsList: [],
  biometricDetails: null,
  biometricSecret: null,
  faqList: null,
  valifyConfig: null,
  termsAndConditionsByName: null,
  otpEmail: null,
  otpPhone: null,
  otpType: 'email',
  taskData: null,
  finalLoader: false,
  otpModalShown: false,
  disableChangeRecipient: false,
};

export const UserIdentityReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_VALIFY_CONFIG:
      case GET_TERMS_CONDITIONS_BY_NAME:
        draft.loading = true;
        break;
      case PROCESS_STEP:
        draft.currentStep = action.payload;
        break;
      case GET_TOKEN:
        draft.loading = true;
        break;
      case UPDATE_PROFILE:
        draft.loading = true;
        break;
      case UPDATE_PROFILE_SUCCESS:
        draft.loading = false;
        break;
      case UPDATE_PROFILE_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_TOKEN_SUCCESS:
        draft.loading = false;
        draft.token = action.payload;
        break;
      case GET_TOKEN_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case UPDATE_PASSWORD:
        draft.loading = true;
        break;
      case UPDATE_PASSWORD_SUCCESS:
        draft.loading = false;
        break;
      case UPDATE_PASSWORD_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_TERMS_CONDITIONS:
        draft.loading = true;
        break;
      case GET_TERMS_CONDITIONS_SUCCESS:
        draft.loading = false;
        draft.termsAndConditions = action.payload;
        break;
      case GET_TERMS_CONDITIONS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case UPLOAD_DOCUMENT:
        draft.loading = true;
        break;
      case UPLOAD_DOCUMENT_SUCCESS:
        draft.loading = false;
        break;
      case UPLOAD_DOCUMENT_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case FETCH_DOCUMENT:
        draft.loading = true;
        break;
      case FETCH_DOCUMENT_SUCCESS:
        draft.loading = false;
        draft.documentsList = action.payload;
        break;
      case FETCH_DOCUMENT_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_DOCUMENT_BY_ID:
        draft.loading = true;
        break;
      case GET_DOCUMENT_BY_ID_SUCCESS:
        draft.loading = false;
        break;
      case GET_DOCUMENT_BY_ID_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case SCAN:
        draft.loading = true;
        break;
      case SCAN_SUCCESS:
        draft.loading = false;
        draft.userData = action.payload;
        break;
      case SCAN_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_FAQS:
        draft.loading = true;
        break;
      case GET_FAQS_SUCCESS:
        draft.loading = false;
        draft.faqList = action.payload;
        break;
      case GET_FAQS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case GET_VALIFY_CONFIG_SUCCESS:
        draft.loading = false;
        draft.valifyConfig = action.payload;
        break;
      case GET_VALIFY_CONFIG_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_TERMS_CONDITIONS_BY_NAME_SUCCESS:
        draft.loading = false;
        draft.termsAndConditionsByName = action.payload;
        break;
      case GET_TERMS_CONDITIONS_BY_NAME_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case SET_OTP_TYPE:
        draft.otpType = action.payload;
        break;

      case SET_OTP_EMAIL:
        draft.otpEmail = action.payload;
        break;
      case SET_OTP_PHONE:
        draft.otpPhone = action.payload;
        break;

      case SET_TASK_DATA_TO_BE_SUBMITTED:
        draft.taskData = action.payload;
        break;

      case SET_FINAL_LOADER:
        draft.finalLoader = action.payload;
        break;

      case TOGGLE_OTP_MODAL:
        draft.otpModalShown = action.payload;
        break;

      case CLEAR_OTP_DATA:
        draft.otpEmail = null;
        draft.otpPhone = null;
        draft.otpType = 'email';
        draft.taskData = null;
        break;

      case CLEAR_USER_DATA:
        draft.userData = null;
        break;
      case DISABLE_CHANGE_RECIPIENT:
        draft.disableChangeRecipient = action.payload;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
