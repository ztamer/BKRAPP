import produce from 'immer';
import { AnyAction } from 'redux';

import {
  DELETE_SAVED_CARD,
  DELETE_SAVED_CARD_ERROR,
  DELETE_SAVED_CARD_SUCCESS,
  GET_SAVED_CARDS,
  GET_SAVED_CARDS_ERROR,
  GET_SAVED_CARDS_SUCCESS,
  REMOVE_SAVED_CARDS,
  RESET_SAVED_CARDS_STATE,
  UPDATE_SAVED_CARD,
  UPDATE_SAVED_CARD_ERROR,
  UPDATE_SAVED_CARD_SUCCESS,
} from './constant';
import {
  IDeleteSavedCard,
  IPaymentCardsInitialState,
  IUpdateSavedCardResponse,
} from './types';

const initialState: IPaymentCardsInitialState = {
  cardsList: [],
  isPaymentCardsLoading: false,

  isUpdatingSavedCardLoading: false,
  isUpdatingSavedCardSuccess: false,

  isDeleteSavedCardLoading: false,
  isDeleteSavedCardSuccess: false,

  error: null,
};

export const paymentCardsReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft as typeof initialState;
    switch (action.type) {
      case GET_SAVED_CARDS:
        draft.isPaymentCardsLoading = true;
        break;
      case GET_SAVED_CARDS_SUCCESS:
        draft.isPaymentCardsLoading = false;
        draft.cardsList = action.payload;
        break;
      case GET_SAVED_CARDS_ERROR:
        draft.isPaymentCardsLoading = false;
        draft.error = action.payload;
        break;

      case REMOVE_SAVED_CARDS:
        draft.cardsList = [];
        break;
      // UPDATE
      case UPDATE_SAVED_CARD:
        draft.isUpdatingSavedCardLoading = true;
        draft.isUpdatingSavedCardSuccess = false;
        break;
      case UPDATE_SAVED_CARD_SUCCESS: {
        const cardList = draft.cardsList;
        const actionPayload = action.payload as IUpdateSavedCardResponse;
        draft.isUpdatingSavedCardLoading = false;
        draft.isUpdatingSavedCardSuccess = true;
        draft.cardsList = cardList?.map(card => {
          if (card?.id === actionPayload?.cardId) {
            return {
              ...card,
              displayName: actionPayload?.cardLabel,
              isDefault: actionPayload?.isDefault,
            };
          }
          return card;
        });
        break;
      }
      case UPDATE_SAVED_CARD_ERROR:
        draft.isUpdatingSavedCardSuccess = false;
        draft.isUpdatingSavedCardLoading = false;
        draft.error = action.payload;
        break;

      // DELETE
      case DELETE_SAVED_CARD:
        draft.isDeleteSavedCardLoading = true;
        draft.isDeleteSavedCardSuccess = false;
        break;
      case DELETE_SAVED_CARD_SUCCESS: {
        const cardList = draft.cardsList;
        const actionPayload = action.payload as IDeleteSavedCard;
        draft.isDeleteSavedCardLoading = false;
        draft.isDeleteSavedCardSuccess = true;
        draft.cardsList = cardList?.filter(card => {
          return card?.id !== actionPayload?.id;
        });
        break;
      }
      case DELETE_SAVED_CARD_ERROR:
        draft.isDeleteSavedCardSuccess = false;
        draft.isDeleteSavedCardLoading = false;
        draft.error = action.payload;
        break;

      case RESET_SAVED_CARDS_STATE:
        draft.isDeleteSavedCardSuccess = false;
        draft.isDeleteSavedCardLoading = false;
        draft.isUpdatingSavedCardLoading = false;
        draft.isUpdatingSavedCardSuccess = false;
        draft.error = null;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
