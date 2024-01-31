import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { MERCHANT_KEY_IN_STORE } from './constant';
import { merchantReducer } from './reducer';
import { MerchantSagas } from './saga';

class MerchantModule implements IStateModule {
  getRootKeyInStore(): string {
    return MERCHANT_KEY_IN_STORE;
  }

  getReducers() {
    return merchantReducer;
  }

  getSagas() {
    return MerchantSagas;
  }
}

export const MerchantModuleInstance = new MerchantModule();
