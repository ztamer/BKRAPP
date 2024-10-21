import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';
import RequestDetailsDocumented from './RequestDetailsStatus/RequestDetailsDocumented';
import { LoanStatusEnum } from '@/hooks/useLoanAlertProps';
import RequestDetailsInstallPayment from './RequestDetailsStatus/RequestDetailsInstallPayment';
import SupportingDocumentsUnderReview from './RequestDetailsStatus/SupportingDocumentsUnderReview';
import RequestDetailsLimeBranch from './RequestDetailsStatus/RequestDetailsLimeBranch';
import { useEffect } from 'react';
import EnhancedLoanAmount from './RequestDetailsStatus/EnhancedLoanAmount';
import RejectedEnhanceLoanDetails from './RequestDetailsStatus/RejectedEnhanceLoanDetails';
import { LoanRequest } from '@/types/schemas/loan';
import { useDispatch, useSelector } from 'react-redux';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { useIsFocused } from '@react-navigation/core';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { CurrentUser } from '@/types/schemas/types';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { useTranslation } from 'react-i18next';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';

const RequestDetailsScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const { t } = useTranslation('loan');
  const dispatch = useDispatch();
  useBottomTabToggle({ navigation });

  const isFocused = useIsFocused();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );

  useEffect(() => {
    if (
      !loanRequest &&
      isFocused &&
      currentUser?.userApp?.user?.identityNumber
    ) {
      dispatch(
        getLoanRequestsListAction({
          nid: currentUser?.userApp?.user?.identityNumber,
        }),
      );
    }
  }, [loanRequest, currentUser, isFocused]);

  return (
    <SafeScreen
      title={t('Loan_Details')}
      displayBackIcon
      style={{ backgroundColor: '#F8FCFC' }}>
      {loanRequest?.status ===
        LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT && (
        <SupportingDocumentsUnderReview />
      )}
      {loanRequest?.status === LoanStatusEnum.ENHANCE_UNDER_REVIEW && (
        <RequestDetailsDocumented /> // to be changed with the screen
      )}
      {loanRequest?.status ===
        LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW && (
        <RequestDetailsDocumented navigation={navigation} />
      )}
      {(loanRequest?.status ===
        LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION ||
        loanRequest?.status === LoanStatusEnum.INITIAL_PRE_APPROVED_AMOUNT) && (
        <RequestDetailsInstallPayment navigation={navigation} />
      )}
      {loanRequest?.status === LoanStatusEnum.DOCUMENTS_REQUIRED && (
        <RequestDetailsLimeBranch navigation={navigation} />
      )}
      {loanRequest?.status === LoanStatusEnum.ENHANCED_PRE_APPROVED_AMOUNT && (
        <EnhancedLoanAmount navigation={navigation} />
      )}
      {loanRequest?.status === LoanStatusEnum.REJECTED_ENHANCE_LOAN && (
        <RejectedEnhanceLoanDetails navigation={navigation} route={route} />
      )}
    </SafeScreen>
  );
};

export default RequestDetailsScreen;
