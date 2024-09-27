import { ISavedUserMasterCard } from '@/types/schemas/card';

export interface IPaymentCardsInitialState {
  cardsList: ISavedUserMasterCard[];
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
