import { OcrDocumentTypes } from '@/config/valifyConfig';
import {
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
  UPDATE_PASSWORD,
  UPDATE_PASSWORD_ERROR,
  UPDATE_PASSWORD_SUCCESS,
  UPLOAD_DOCUMENT,
  UPLOAD_DOCUMENT_ERROR,
  UPLOAD_DOCUMENT_SUCCESS,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_ERROR,
  VALIDATE_BIOMETRIC_SUCCESS,
} from './constant';

export interface ScanPayload {
  documentType:
    | OcrDocumentTypes.Egyptian_National_ID
    | OcrDocumentTypes.Egyptian_Passport
    | OcrDocumentTypes.Egyptian_Car_License;
  verifyDocument: boolean;
  body: {
    frontImg: string;
    backImg: string;
  };
}
export const updateOnboardingProcessStepAction = (step: string) => ({
  type: PROCESS_STEP,
  payload: step,
});
export const getValifyTokenAction = (req?: any) => ({
  type: GET_TOKEN,
  payload: req,
});

export const successGetValifyTokenAction = (response: any) => ({
  type: GET_TOKEN_SUCCESS,
  payload: response,
});

export const errorGetValifyTokenAction = (error: any) => ({
  type: GET_TOKEN_ERROR,
  payload: error,
});
export const updatePasswordAction = (req?: any) => ({
  type: UPDATE_PASSWORD,
  payload: req,
});

export const successUpdatePasswordAction = (response: any) => ({
  type: UPDATE_PASSWORD_SUCCESS,
  payload: response,
});

export const errorUpdatePasswordAction = (error: any) => ({
  type: UPDATE_PASSWORD_ERROR,
  payload: error,
});
export const getSavedCardsAction = (req?: any) => ({
  type: GET_SAVED_CARDS,
  payload: req,
});

export const successGetSavedCardsAction = (response: any) => ({
  type: GET_SAVED_CARDS_SUCCESS,
  payload: response,
});

export const errorGetSavedCardsAction = (error: any) => ({
  type: GET_SAVED_CARDS_ERROR,
  payload: error,
});
export const validateBiometricAction = (req?: any) => ({
  type: VALIDATE_BIOMETRIC,
  payload: req,
});

export const successValidateBiometricAction = (response: any) => ({
  type: VALIDATE_BIOMETRIC_SUCCESS,
  payload: response,
});

export const errorValidateBiometricAction = (error: any) => ({
  type: VALIDATE_BIOMETRIC_ERROR,
  payload: error,
});
export const getTermsAndConditionsAction = (req?: any) => ({
  type: GET_TERMS_CONDITIONS,
  payload: req,
});
export const successUploadDocumentAction = (response: any) => ({
  type: UPLOAD_DOCUMENT_SUCCESS,
  payload: response,
});

export const errorUploadDocumentAction = (error: any) => ({
  type: UPLOAD_DOCUMENT_ERROR,
  payload: error,
});
export const uploadDocumentAction = (req?: any) => ({
  type: UPLOAD_DOCUMENT,
  payload: req,
});

export const successGetTermsAndConditionsAction = (response: any) => ({
  type: GET_TERMS_CONDITIONS_SUCCESS,
  payload: response,
});

export const errorGetTermsAndConditionsAction = (error: any) => ({
  type: GET_TERMS_CONDITIONS_ERROR,
  payload: error,
});
export const getScanDataAction = (req?: any) => ({
  type: SCAN,
  payload: req,
});

export const successGetScanDataAction = (response: any) => ({
  type: SCAN_SUCCESS,
  payload: response,
});

export const errorGetScanDataAction = (error: any) => ({
  type: SCAN_ERROR,
  payload: error,
});
