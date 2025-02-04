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
  IUpdateSavedCard,
  IUpdateSavedCardResponse,
} from './types';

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

export const removeSavedCardsAction = () => ({
  type: REMOVE_SAVED_CARDS,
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

export const resetSavedCardsState = () => ({
  type: RESET_SAVED_CARDS_STATE,
});
