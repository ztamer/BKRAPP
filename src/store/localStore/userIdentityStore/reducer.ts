import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_FAQS,
  GET_FAQS_ERROR,
  GET_FAQS_SUCCESS,
  GET_SAVED_CARDS,
  GET_SAVED_CARDS_ERROR,
  GET_SAVED_CARDS_SUCCESS,
  GET_TERMS_CONDITIONS,
  GET_TERMS_CONDITIONS_ERROR,
  GET_TERMS_CONDITIONS_SUCCESS,
  GET_TOKEN,
  GET_TOKEN_ERROR,
  GET_TOKEN_SUCCESS,
  PROCESS_STEP,
  SCAN,
  SCAN_ERROR,
  SCAN_SUCCESS,
  START_BIOMETRIC_PROCESS,
  START_BIOMETRIC_PROCESS_ERROR,
  START_BIOMETRIC_PROCESS_SUCCESS,
  UPDATE_PASSWORD,
  UPDATE_PASSWORD_ERROR,
  UPDATE_PASSWORD_SUCCESS,
  UPLOAD_DOCUMENT,
  UPLOAD_DOCUMENT_ERROR,
  UPLOAD_DOCUMENT_SUCCESS,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_ERROR,
  VALIDATE_BIOMETRIC_PROCESS,
  VALIDATE_BIOMETRIC_PROCESS_ERROR,
  VALIDATE_BIOMETRIC_PROCESS_SUCCESS,
  VALIDATE_BIOMETRIC_SUCCESS,
} from './constant';

const initialState = {
  token: null,
  loading: false,
  error: null,
  userData: null,
  currentStep: null,
  termsAndConditions: null,
  documentsList: [],
  cardsList: null,
  biometricDetails: null,
  biometricSecret: null,
  faqList: null,
};

export const UserIdentityReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case PROCESS_STEP:
        draft.currentStep = action.payload;
        break;
      case GET_TOKEN:
        draft.loading = true;
        break;
      case GET_TOKEN_SUCCESS:
        draft.loading = false;
        draft.token = action.payload;
        break;
      case GET_TOKEN_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case VALIDATE_BIOMETRIC:
        draft.loading = true;
        break;
      case VALIDATE_BIOMETRIC_SUCCESS:
        draft.loading = false;
        draft.biometricDetails = action.payload;
        break;
      case VALIDATE_BIOMETRIC_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case START_BIOMETRIC_PROCESS:
        draft.loading = true;
        break;
      case START_BIOMETRIC_PROCESS_SUCCESS:
        draft.loading = false;
        draft.biometricSecret = action.payload;
        break;
      case START_BIOMETRIC_PROCESS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case VALIDATE_BIOMETRIC_PROCESS:
        draft.loading = true;
        break;
      case VALIDATE_BIOMETRIC_PROCESS_SUCCESS:
        draft.loading = false;
        break;
      case VALIDATE_BIOMETRIC_PROCESS_ERROR:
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
      case GET_SAVED_CARDS:
        draft.loading = true;
        break;
      case GET_SAVED_CARDS_SUCCESS:
        draft.loading = false;
        draft.cardsList = action.payload;
        break;
      case GET_SAVED_CARDS_ERROR:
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
        draft.documentsList.push(action.payload);
        break;
      case UPLOAD_DOCUMENT_ERROR:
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
      default:
        return safeDraft;
    }
    return draft;
  },
);
