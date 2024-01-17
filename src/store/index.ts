import { MainModule } from '@retail/rise-frontend-state-management';
import globalApplicationContext from './globalApplicationContext';
import activeModules from './modules';

/**
 * Creating the GlobalState (contains Store, Reducers, Sagas)
 */

const middlewares = [
  /* other middlewares */
];
if (__DEV__ && !process.env.JEST_WORKER_ID) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const createDebugger = require('redux-flipper').default;
  middlewares.push(createDebugger());
}

const globalState = MainModule.GlobalState.getInstance(
  globalApplicationContext,
  activeModules,
  null,
  null,
  middlewares,
);

export default globalState;
