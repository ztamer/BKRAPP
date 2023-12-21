import { MainModule } from "rise-frontend-state-management";
import globalApplicationContext from "./globalApplicationContext";
import activeModules from "./modules";

/**
 * Creating the GlobalState (contains Store, Reducers, Sagas)
 */

const middlewares = [
  /* other middlewares */
];

if (__DEV__) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires,import/no-extraneous-dependencies
  const createDebugger = require("redux-flipper").default;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  middlewares.push(createDebugger());
}

const globalState = MainModule.GlobalState.getInstance(
  globalApplicationContext,
  activeModules,
  null,
  null,
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  ...middlewares
);

export default globalState;
