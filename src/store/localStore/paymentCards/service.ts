import { ApiService, IApplicationContext } from '@platform/rise-frontend-core';
import { IDeleteSavedCard, IUpdateSavedCard } from './types';

export class PaymentCardsServices {
  private apiService: ApiService;

  constructor(private applicationContext: IApplicationContext) {
    this.apiService = new ApiService(this.applicationContext);
  }

  getSavedCards(): Promise<any> {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.CARDS.GET_CARDS_LIST;

    return this.apiService.invoke(endpoint, null);
  }

  deleteSavedCard(payload: IDeleteSavedCard): Promise<any> {
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.CARDS.DELETE_CARD;

    return this.apiService.invoke(endpoint, null, {
      pathVariable: payload?.id,
    });
  }

  updateSavedCard(payload: IUpdateSavedCard): Promise<any> {
    const { cardLabel, cardId, isDefault } = payload;
    const endpoint =
      this.applicationContext.getApiConfig().PRIVATE.CARDS.UPDATE_CARD;

    return this.apiService.invoke(endpoint, {
      cardId,
      displayName: cardLabel,
      isDefault,
    });
  }
}
