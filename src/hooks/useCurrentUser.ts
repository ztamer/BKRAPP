import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useSelector } from 'react-redux';

// This hook provides access to the currently connected user and its company
export const useCurrentUser = () => {
  // Utils

  // Store
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  const isUserAuthenticated = Boolean(currentUser);

  // Computed

  // Result
  return {
    user: currentUser,
    isUserAuthenticated,
  };
};
