import React from 'react';
import {
  CommonActions,
  NavigationContainerRef,
} from '@react-navigation/native';

/**
 * Used to navigating without the navigation prop
 * @see https://reactnavigation.org/docs/navigating-without-navigation-prop/
 *
 * You can add other navigation functions that you need and export them
 */
export const navigationRef = React.createRef<NavigationContainerRef<any>>();
export function navigateAndReset(routes = [], index = 0) {
  navigationRef.current?.dispatch(
    CommonActions.reset({
      index,
      routes,
    }),
  );
}

export function navigateAndSimpleReset(name: string, params?: object) {
  navigationRef.current?.dispatch(
    CommonActions.navigate({
      name,
      params,
    }),
  );
}

export const goBack = () => {
  if (navigationRef.current?.canGoBack()) {
    navigationRef.current?.goBack();
  }
};
