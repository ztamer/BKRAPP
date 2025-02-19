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

export const getSavedCardsAction = () => ({
  type: GET_SAVED_CARDS,
});

export const successGetSavedCardsAction = () => ({
  type: GET_SAVED_CARDS_SUCCESS,
});

export const errorGetSavedCardsAction = (error: any) => ({
  type: GET_SAVED_CARDS_ERROR,
  payload: error,
});

export const removeSavedCardsAction = () => ({
  type: REMOVE_SAVED_CARDS,
});

// UPDATE SAVED CARD
export const updateSavedCardAction = () => ({
  type: UPDATE_SAVED_CARD,
});

export const successUpdateSavedCard = () => ({
  type: UPDATE_SAVED_CARD_SUCCESS,
});

export const errorUpdateSavedCard = (error: unknown) => ({
  type: UPDATE_SAVED_CARD_ERROR,
  payload: error,
});

// DELETE SAVED CARD
export const deleteSavedCardAction = () => ({
  type: DELETE_SAVED_CARD,
});

export const successDeleteSavedCard = () => ({
  type: DELETE_SAVED_CARD_SUCCESS,
});

export const errorDeleteSavedCard = (error: unknown) => ({
  type: DELETE_SAVED_CARD_ERROR,
  payload: error,
});

export const resetSavedCardsStateAction = () => ({
  type: RESET_SAVED_CARDS_STATE,
});
