import { useCurrentUser } from '@/hooks/useCurrentUser';
import { LoanModule } from '@/store/localStore';
import {
  getEarlySettlementDetailsAction,
  getLoansListAction,
} from '@/store/localStore/loanStore/action';
import { getLoansListSelector } from '@/store/localStore/loanStore/selectors';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useGetLoansMethods = () => {
  const dispatch = useDispatch();
  const loansList = useSelector(getLoansListSelector);

  const { user: currentUser } = useCurrentUser();
  const identityNumber = currentUser?.userApp?.user?.identityNumber;
  const isLoanListLoading = useSelector(
    LoanModule.selectors.getLoansListLoaderSelector,
  );

  const isEarlySettlementDetailsLoading = useSelector(
    LoanModule.selectors.getEarlySettlementDetailsLoaderSelector,
  );

  const triggerGetEarlySettlementDetails = (cuAccountID: number) => {
    dispatch(
      getEarlySettlementDetailsAction({
        cuAccountID,
      }),
    );
  };

  const triggerGetLoansList = (nid: string) => {
    dispatch(
      getLoansListAction({
        nid,
      }),
    );
  };

  const handleRefresh = () => {
    if (currentUser && currentUser.userApp?.user?.identityNumber) {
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
    if (identityNumber && !loansList?.length) {
      triggerGetLoansList(identityNumber);
    }
  }, [identityNumber]);

  return {
    loansList,
    isLoanListLoading,
    triggerGetLoansList,
    triggerGetEarlySettlementDetails,
    isEarlySettlementDetailsLoading,
    handleRefresh,
    pastLoans,
    activeLoans,
  };
};

export default useGetLoansMethods;
