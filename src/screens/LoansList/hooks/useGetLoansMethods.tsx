import { useCurrentUser } from '@/hooks/useCurrentUser';
import { LoanModule } from '@/store/localStore';
import { getLoansListAction } from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useGetLoansMethods = () => {
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);
  const { user: currentUser } = useCurrentUser();
  const isLoanListLoading = useSelector(
    LoanModule.selectors.getLoansListLoaderSelector,
  );

  const triggerGetLoansList = (nid: string) => {
    dispatch(
      getLoansListAction({
        nid,
      }),
    );
  };

  const handleRefresh = () => {
    if (currentUser && currentUser?.userApp?.user?.identityNumber) {
      triggerGetLoansList(currentUser.userApp.user.identityNumber);
    }
  };

  const pastLoans = useMemo(
    () => loansList?.filter(loan => !loan?.loans[0]?.active),
    [loansList?.length],
  );

  const activeLoans = useMemo(
    () => loansList?.filter(loan => loan?.loans[0]?.active),
    [loansList?.length],
  );

  useEffect(() => {
    if (
      currentUser &&
      currentUser?.userApp?.user?.identityNumber &&
      !loansList?.length
    ) {
      triggerGetLoansList(currentUser.userApp.user.identityNumber);
    }
  }, [currentUser?.userApp?.user?.identityNumber]);

  return {
    loansList,
    isLoanListLoading,
    triggerGetLoansList,
    handleRefresh,
    pastLoans,
    activeLoans,
  };
};

export default useGetLoansMethods;
