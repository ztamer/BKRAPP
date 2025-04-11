import { DECISION_TABLES_KEY_IN_STORE } from './constant';
import { DecisionTablesState } from './types';

export const decisionTablesSelector = (state: {
  [DECISION_TABLES_KEY_IN_STORE]: DecisionTablesState;
}): DecisionTablesState => {
  return state[DECISION_TABLES_KEY_IN_STORE];
};

export const minAgeSelector = (state: {
  [DECISION_TABLES_KEY_IN_STORE]: DecisionTablesState;
}): number | null => {
  return state[DECISION_TABLES_KEY_IN_STORE].minAge;
};

export const loadingSelector = (state: {
  [DECISION_TABLES_KEY_IN_STORE]: DecisionTablesState;
}): boolean => {
  return state[DECISION_TABLES_KEY_IN_STORE].loading;
};
