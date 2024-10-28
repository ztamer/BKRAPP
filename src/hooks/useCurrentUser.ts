import { StorageKeys } from '@/enums/StorageKeys';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useEffect } from 'react';
import { useMMKVBoolean } from 'react-native-mmkv';
import { useDispatch, useSelector } from 'react-redux';

// This hook provides access to the currently connected user and its company
export const useCurrentUser = (checkWhoAmI = false) => {
  const [isLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);
  const dispatch = useDispatch();

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const isLoggedInSelector: boolean | undefined = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const isUserAuthenticated = isLoggedIn || isLoggedInSelector;

  useEffect(() => {
    if (checkWhoAmI && isLoggedIn && !isLoggedInSelector) {
      dispatch(AuthModule.actions.whoAmiAction());
    }
  }, [isLoggedIn, isLoggedInSelector, checkWhoAmI]);

  return {
    user: currentUser,
    isUserAuthenticated,
  };
};
