import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { LOAN_KEY_IN_STORE } from './constant';
import { loanReducer } from './reducer';
import { LoanSagas } from './saga';

class LoanModule implements IStateModule {
  getRootKeyInStore(): string {
    return LOAN_KEY_IN_STORE;
  }

  getReducers() {
    return loanReducer;
  }

  getSagas() {
    return LoanSagas;
  }
}

export const LoanModuleInstance = new LoanModule();
