import { NOTIFICATION_KEY_IN_STORE } from './constants';

export const getIsNavigationBlocked = (state: {
  [NOTIFICATION_KEY_IN_STORE]: { blockNavigation: boolean };
}) => {
  return state[NOTIFICATION_KEY_IN_STORE]?.blockNavigation;
};
