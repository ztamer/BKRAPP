import { IStateModule } from '@retail/rise-frontend-state-management/lib/main/types';
import { DECISION_TABLES_KEY_IN_STORE } from './constant';
import { decisionTablesReducer } from './reducer';
import { decisionTablesSaga } from './saga';

class DecisionTablesModule implements IStateModule {
  getRootKeyInStore(): string {
    return DECISION_TABLES_KEY_IN_STORE;
  }

  getReducers() {
    return decisionTablesReducer;
  }

  getSagas() {
    return decisionTablesSaga;
  }
}

export const DecisionTablesModuleInstance = new DecisionTablesModule();
