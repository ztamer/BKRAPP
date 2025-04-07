import { BLOCK_NAVIGATION, RELEASE_NAVIGATION } from './constants';

export const blockNavigation = () => ({
  type: BLOCK_NAVIGATION,
});

export const releaseNavigation = () => ({
  type: RELEASE_NAVIGATION,
});
