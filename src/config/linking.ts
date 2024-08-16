import { LinkingOptions } from '@react-navigation/native';
import { defaultDeeplinkHandle } from '../navigators/utils';

/**
 * @deprecated in favor of listener in app.tsx (no longer pass linking to nav)
 */

export const linking: LinkingOptions<any> = {
  prefixes: ['mob://'],
  subscribe(listener) {
    const linkingSubscription = defaultDeeplinkHandle(listener);
    return () => {
      linkingSubscription.remove();
    };
  },
};
