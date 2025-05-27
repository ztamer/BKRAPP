import { StorageKeys } from '@/enums/StorageKeys';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@/store/localStore';
import { useEffect } from 'react';
import { useMMKVBoolean } from 'react-native-mmkv';
import { useDispatch, useSelector } from 'react-redux';

/**
 * ? uncomment if we want to save session when leaving app (doesnt work ios)
 * export const useCurrentUser = (checkWhoAmI = false) => {
 * const [isLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);
 * const dispatch = useDispatch();

 * const currentUser: CurrentUser | undefined = useSelector(
 *   AuthModule.selectors.getAuthUserSelector,
 * );
 * const isLoggedInSelector: boolean | undefined = useSelector(
 *   AuthModule.selectors.getIsLoggedInSelector,
 * );

 * const isUserAuthenticated = isLoggedIn || isLoggedInSelector;

 * useEffect(() => {
 *   if (checkWhoAmI && isLoggedIn && !isLoggedInSelector) {
 *     dispatch(AuthModule.actions.whoAmiAction());
 *   }
 * }, [isLoggedIn, isLoggedInSelector, checkWhoAmI]);

 * return {
 *   user: currentUser,
 *   isUserAuthenticated,
 * };
 * };*/

export const useCurrentUser = (logoutOnInit = false) => {
  const dispatch = useDispatch();

  const [isLoggedIn, setIsLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const isUserAuthenticated: boolean | undefined = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const isAuthLoading: boolean | undefined = useSelector(
    AuthModule.selectors.getAuthLoadingSelector,
  );

  useEffect(() => {
    if (!logoutOnInit) return;
    // if (!isLoggedIn) return; when device is inactive, isLoggedIn stays false so we cant login again
    dispatch(AuthModule.actions.authLogoutRequestAction());
    setIsLoggedIn(false);
  }, [logoutOnInit]);

  return {
    user: currentUser,
    isUserAuthenticated,
    isAuthLoading,
    isLoggedIn,
  };
};
