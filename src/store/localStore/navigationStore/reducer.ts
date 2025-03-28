import produce from 'immer';
import { AnyAction } from 'redux';

import { BLOCK_NAVIGATION, RELEASE_NAVIGATION } from './constants';

const initialState: { blockNavigation: boolean } = {
  blockNavigation: false,
};

export const navigationReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case BLOCK_NAVIGATION:
        draft.blockNavigation = true;
        break;
      case RELEASE_NAVIGATION:
        draft.blockNavigation = false;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
