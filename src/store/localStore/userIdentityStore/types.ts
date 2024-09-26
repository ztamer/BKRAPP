export type ValifyConfigResponse = {
  bundleKey: string;
  baseUrl: string;
};

export interface Term {
  id: number;
  name: string;
  description: {
    ar: string;
    en: string;
  };
  titles: {
    ar: string;
    en: string;
  };
}

export type OtpType = 'email' | 'phone';

export interface IUpdateSavedCard {
  isDefault: boolean;
  cardLabel: string;
  cardToken: string;
}

export interface IDeleteSavedCard {
  cardToken: string;
}

export type IUpdateSavedCardResponse = IUpdateSavedCard;
