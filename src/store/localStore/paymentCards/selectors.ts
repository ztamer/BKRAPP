import { PAYMENT_CARDS_KEY_STORE } from './constant';
import { IPaymentCardsInitialState } from './types';

export const getCardsSelector = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.cardsList;
};

export const getCardsLoader = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.isPaymentCardsLoading;
};

export const isSaveCardUpdatingLoadingSelector = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.isUpdatingSavedCardLoading;
};

export const isSaveCardUpdatingSuccessSelector = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.isUpdatingSavedCardSuccess;
};

export const isSaveCardDeleteLoadingSelector = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.isDeleteSavedCardLoading;
};

export const isSaveCardDeleteSuccessSelector = (state: {
  [PAYMENT_CARDS_KEY_STORE]: IPaymentCardsInitialState;
}) => {
  return state[PAYMENT_CARDS_KEY_STORE]?.isDeleteSavedCardSuccess;
};
