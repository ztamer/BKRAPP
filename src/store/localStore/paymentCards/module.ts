import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { PAYMENT_CARDS_KEY_STORE } from './constant';
import { paymentCardsReducer } from './reducer';
import { paymentCardsSagas } from './saga';

class PaymentCardsModule implements IStateModule {
  getRootKeyInStore(): string {
    return PAYMENT_CARDS_KEY_STORE;
  }

  getReducers() {
    return paymentCardsReducer;
  }

  getSagas() {
    return paymentCardsSagas;
  }
}

export const PaymentCardsModuleInstance = new PaymentCardsModule();
