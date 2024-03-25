import {
  CommonActions,
  createNavigationContainerRef,
  DrawerActions,
} from '@react-navigation/native';

import { ApplicationStackParamList } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

/**
 * Used to navigating without the navigation prop
 * @see https://reactnavigation.org/docs/navigating-without-navigation-prop/
 *
 * You can add other navigation functions that you need and export them
 */
export const navigationRef =
  createNavigationContainerRef<ApplicationStackParamList>();
export function navigateAndReset(routes = [], index = 0) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index,
        routes,
      }),
    );
  }
}

export function navigate(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({
        name,
        params,
      }),
    );
  }
}

export function navigateAndSimpleReset(name: string, index = 0) {
  if (navigationRef.isReady()) {
    if (name === Pages.HOME_SCREEN) {
      // If the provided name is Pages.HOME_SCREEN, reset the navigation stack to have only the HOME_SCREEN
      navigationRef.dispatch(
        CommonActions.reset({
          index,
          routes: [{ name: Pages.HOME_SCREEN }],
        }),
      );
    } else {
      // Otherwise, perform a simple reset with the provided name
      navigationRef.dispatch(
        CommonActions.reset({
          index,
          routes: [{ name }],
        }),
      );
    }
  }
}

export function toggleDrawer() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(DrawerActions.toggleDrawer());
  }
}
export function closeDrawer() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(DrawerActions.closeDrawer());
  }
}
export const goBack = () => {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
};
export const isTabFocused = (name: string) => {
  if (navigationRef.isReady()) {
    if (name === navigationRef.getCurrentRoute()?.name) return true;

    const currentTabState =
      navigationRef.getState()?.routes[0].state?.routes[0]?.state;
    return (
      !!currentTabState &&
      !!currentTabState?.index &&
      !!currentTabState?.routeNames &&
      currentTabState?.routeNames[currentTabState?.index] === name
    );
  }
  return false;
};
