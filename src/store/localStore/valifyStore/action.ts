import { APIS } from '@/config/endPoints';
import { OcrDocumentTypes } from '@/config/valifyConfig';
import {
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

export const successGetScanDataAction = (response: any) => ({
  type: SCAN_SUCCESS,
  payload: response,
});

export const errorGetScanDataAction = (error: any) => ({
  type: SCAN_ERROR,
  payload: error,
});

export const fetchTermsAndConditions = async (dispatch: any) => {
  try {
    dispatch(getTermsAndConditionsAction());
    const response = await fetch(
      APIS.PUBLIC.LEGAL_NOTICE.TERMS_CONDITIONS.url as RequestInfo,
      {
        method: APIS.PUBLIC.LEGAL_NOTICE.TERMS_CONDITIONS.method,
      },
    );
    const respBody = await response.text();
    console.log('fetchTermsAndConditions ----', respBody);
    if (!response.ok) {
      dispatch(errorGetTermsAndConditionsAction(respBody));
      return;
    }
    dispatch(successGetTermsAndConditionsAction(respBody));
  } catch (error) {
    dispatch(errorGetTermsAndConditionsAction(error));
  }
};
export const fetchOCRToken = async (dispatch: any) => {
  try {
    dispatch(getValifyTokenAction());
    const response = await fetch(
      APIS.PUBLIC.VALIFY.GET_VALIFY_TOKEN.url as RequestInfo,
      {
        method: APIS.PUBLIC.VALIFY.GET_VALIFY_TOKEN.method,
      },
    );
    const respBody = await response.text();
    if (!response.ok) {
      dispatch(errorGetValifyTokenAction(respBody));
      return;
    }
    dispatch(successGetValifyTokenAction(respBody));
  } catch (error) {
    dispatch(errorGetValifyTokenAction(error));
  }
};
export const fetchOCRData = async (dispatch: any, payload: ScanPayload) => {
  try {
    dispatch(getScanDataAction());
    const urlWithQueryParams = `${
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.url
    }?documentType=${
      payload.documentType
    }&verifyDocument=${payload.verifyDocument.toString()}`;
    const response = await fetch(urlWithQueryParams as RequestInfo, {
      method: APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.method,
      body: JSON.stringify(payload.body),
    });
    const respBody = await response.text();
    if (!response.ok) {
      dispatch(errorGetScanDataAction(respBody));
      return;
    }
    if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
      dispatch(
        successGetScanDataAction(APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.mock),
      );
    } else {
      dispatch(successGetScanDataAction(respBody));
    }
  } catch (error) {
    dispatch(errorGetScanDataAction(error));
  }
};
