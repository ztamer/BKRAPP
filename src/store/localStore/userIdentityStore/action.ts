import { OCRResponseRoot } from '@/types/valify/valifyResponseType';
import {
  DELETE_SAVED_CARD,
  DELETE_SAVED_CARD_ERROR,
  DELETE_SAVED_CARD_SUCCESS,
  FETCH_DOCUMENT,
  FETCH_DOCUMENT_ERROR,
  FETCH_DOCUMENT_SUCCESS,
  GET_DOCUMENT_BY_ID,
  GET_DOCUMENT_BY_ID_ERROR,
  GET_DOCUMENT_BY_ID_SUCCESS,
  GET_FAQS,
  GET_FAQS_ERROR,
  GET_FAQS_SUCCESS,
  GET_SAVED_CARDS,
  GET_SAVED_CARDS_ERROR,
  GET_SAVED_CARDS_SUCCESS,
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
  UPDATE_PASSWORD,
  UPDATE_PASSWORD_ERROR,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PROFILE,
  UPDATE_PROFILE_ERROR,
  UPDATE_PROFILE_SUCCESS,
  UPDATE_SAVED_CARD,
  UPDATE_SAVED_CARD_ERROR,
  UPDATE_SAVED_CARD_SUCCESS,
  UPLOAD_DOCUMENT,
  UPLOAD_DOCUMENT_ERROR,
  UPLOAD_DOCUMENT_SUCCESS,
} from './constant';
import {
  IDeleteSavedCard,
  IUpdateSavedCard,
  IUpdateSavedCardResponse,
  OtpType,
  ValifyConfigResponse,
} from './types';

export const getTermsConditionsByNameAction = (payload: { name: string }) => ({
  type: GET_TERMS_CONDITIONS_BY_NAME,
  payload,
});

export const getTermsConditionsByNameErrorAction = (error: any) => ({
  type: GET_TERMS_CONDITIONS_BY_NAME_ERROR,
  payload: error,
});

export const getTermsConditionsByNameSuccessAction = (response: any) => ({
  type: GET_TERMS_CONDITIONS_BY_NAME_SUCCESS,
  payload: response,
});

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

export const getValifyConfigAction = (req?: any) => ({
  type: GET_VALIFY_CONFIG,
  payload: req,
});

export const successGetValifyConfigAction = (
  response: ValifyConfigResponse,
) => ({
  type: GET_VALIFY_CONFIG_SUCCESS,
  payload: response,
});

export const errorGetValifyConfigAction = (error: any) => ({
  type: GET_VALIFY_CONFIG_ERROR,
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
export const updateProfileAction = (req?: any) => ({
  type: UPDATE_PROFILE,
  payload: req,
});

export const successUpdateProfileAction = (response: any) => ({
  type: UPDATE_PROFILE_SUCCESS,
  payload: response,
});

export const errorUpdateProfileAction = (error: any) => ({
  type: UPDATE_PROFILE_ERROR,
  payload: error,
});
export const getSavedCardsAction = () => ({
  type: GET_SAVED_CARDS,
});

export const successGetSavedCardsAction = (response: any) => ({
  type: GET_SAVED_CARDS_SUCCESS,
  payload: response,
});

export const errorGetSavedCardsAction = (error: any) => ({
  type: GET_SAVED_CARDS_ERROR,
  payload: error,
});

// UPDATE SAVED CARD
export const updateSavedCard = (payload: IUpdateSavedCard) => ({
  type: UPDATE_SAVED_CARD,
  payload,
});

export const successUpdateSavedCard = (payload: IUpdateSavedCardResponse) => ({
  type: UPDATE_SAVED_CARD_SUCCESS,
  payload,
});

export const errorUpdateSavedCard = (error: unknown) => ({
  type: UPDATE_SAVED_CARD_ERROR,
  payload: error,
});

// DELETE SAVED CARD
export const deleteSavedCard = (payload: IDeleteSavedCard) => ({
  type: DELETE_SAVED_CARD,
  payload,
});

export const successDeleteSavedCard = (payload: IDeleteSavedCard) => ({
  type: DELETE_SAVED_CARD_SUCCESS,
  payload,
});

export const errorDeleteSavedCard = (error: unknown) => ({
  type: DELETE_SAVED_CARD_ERROR,
  payload: error,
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
export const successFetchDocumentsAction = (response: any) => ({
  type: FETCH_DOCUMENT_SUCCESS,
  payload: response,
});

export const errorFetchDocumentsAction = (error: any) => ({
  type: FETCH_DOCUMENT_ERROR,
  payload: error,
});
export const fetchDocumentsAction = (req?: any) => ({
  type: FETCH_DOCUMENT,
  payload: req,
});
export const successGetDocumentByIdAction = (response: any) => ({
  type: GET_DOCUMENT_BY_ID_SUCCESS,
  payload: response,
});

export const errorGetDocumentByIdAction = (error: any) => ({
  type: GET_DOCUMENT_BY_ID_ERROR,
  payload: error,
});
export const getDocumentByIdAction = (req: any) => ({
  type: GET_DOCUMENT_BY_ID,
  payload: req,
});
export const getTermsAndConditionsAction = (req?: any) => ({
  type: GET_TERMS_CONDITIONS,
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

export const successGetScanDataAction = (response: OCRResponseRoot) => ({
  type: SCAN_SUCCESS,
  payload: response,
});

export const errorGetScanDataAction = (error: any) => ({
  type: SCAN_ERROR,
  payload: error,
});

export const getFAQsAction = (req?: any) => ({
  type: GET_FAQS,
  payload: req,
});

export const successGetFAQsAction = (response: any) => ({
  type: GET_FAQS_SUCCESS,
  payload: response,
});

export const errorGetFAQsAction = (error: any) => ({
  type: GET_FAQS_ERROR,
  payload: error,
});

export const setOtpEmailAction = (email: string) => ({
  type: SET_OTP_EMAIL,
  payload: email,
});

export const setOtpPhoneAction = (phone: string) => ({
  type: SET_OTP_PHONE,
  payload: phone,
});

export const setOtpTypeAction = (type: OtpType) => ({
  type: SET_OTP_TYPE,
  payload: type,
});

export const setTaskDataToBeSubmittedAction = (data: any) => ({
  type: SET_TASK_DATA_TO_BE_SUBMITTED,
  payload: data,
});

export const setFinalLoaderAction = (data: boolean) => ({
  type: SET_FINAL_LOADER,
  payload: data,
});
