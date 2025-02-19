export interface IPaymentCardsInitialState {
  isPaymentCardsLoading: boolean;
  isUpdatingSavedCardLoading: boolean;
  isUpdatingSavedCardSuccess: boolean;
  isDeleteSavedCardLoading: boolean;
  isDeleteSavedCardSuccess: boolean;
  error: any;
}

export interface IUpdateSavedCard {
  isDefault: boolean;
  cardLabel: string;
  cardId: number;
}

export interface IDeleteSavedCard {
  id: number;
}

export type IUpdateSavedCardResponse = IUpdateSavedCard;
