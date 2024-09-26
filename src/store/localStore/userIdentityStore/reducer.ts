import produce from 'immer';
import { AnyAction } from 'redux';

import { ISavedUserMasterCard } from '@/types/schemas/card';
import {
  CLEAR_OTP_DATA,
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
  UPDATE_SAVED_CARD,
  UPDATE_SAVED_CARD_ERROR,
  UPDATE_SAVED_CARD_SUCCESS,
  UPLOAD_DOCUMENT,
  UPLOAD_DOCUMENT_ERROR,
  UPLOAD_DOCUMENT_SUCCESS,
} from './constant';
import { IDeleteSavedCard, IUpdateSavedCardResponse } from './types';

const initialState = {
  token: null,
  loading: false,
  error: null,
  userData: null,
  currentStep: null,
  termsAndConditions: null,
  documentsList: [],
  cardsList: [],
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

  isUpdatingSavedCardLoading: false,
  isUpdatingSavedCardSuccess: false,

  isDeleteSavedCardLoading: false,
  isDeleteSavedCardSuccess: false,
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
      case UPDATE_SAVED_CARD:
        draft.isUpdatingSavedCardLoading = true;
        draft.isUpdatingSavedCardSuccess = false;
        break;
      case UPDATE_SAVED_CARD_SUCCESS: {
        const cardList = draft.cardsList as ISavedUserMasterCard[];
        const actionPayload = action.payload as IUpdateSavedCardResponse;
        draft.isUpdateSavedCardLoading = false;
        draft.isUpdatingSavedCardSuccess = true;
        draft.cardsList = cardList?.map(card => {
          if (card?.token === actionPayload?.cardToken) {
            return {
              ...card,
              holderName: actionPayload?.cardLabel,
              isDefault: actionPayload?.isDefault,
            };
          }
          return card;
        });
        break;
      }
      case UPDATE_SAVED_CARD_ERROR:
        draft.isUpdatingSavedCardSuccess = false;
        draft.isUpdateSavedCardLoading = false;
        draft.error = action.payload;
        break;

      // DELETE

      case DELETE_SAVED_CARD:
        draft.isDeleteSavedCardLoading = true;
        draft.isDeleteSavedCardSuccess = false;
        break;

      case DELETE_SAVED_CARD_SUCCESS: {
        const cardList = draft.cardsList as ISavedUserMasterCard[];
        const actionPayload = action.payload as IDeleteSavedCard;
        draft.isUpdateSavedCardLoading = false;
        draft.isDeleteSavedCardSuccess = true;
        draft.cardsList = cardList?.filter(card => {
          return card?.token !== actionPayload?.cardToken;
        });
        break;
      }
      case DELETE_SAVED_CARD_ERROR:
        draft.isDeleteSavedCardSuccess = false;
        draft.isUpdateSavedCardLoading = false;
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

      case CLEAR_OTP_DATA:
        draft.otpEmail = null;
        draft.otpPhone = null;
        draft.otpType = 'email';
        draft.taskData = null;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
