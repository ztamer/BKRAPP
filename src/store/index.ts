import { MainModule } from '@retail/rise-frontend-state-management';
import globalApplicationContext from './globalApplicationContext';
import activeModules from './modules';

/**
 * Creating the GlobalState (contains Store, Reducers, Sagas)
 */

const globalState = MainModule.GlobalState.getInstance(
  globalApplicationContext,
  activeModules,
  null,
  null,
);

export default globalState;
