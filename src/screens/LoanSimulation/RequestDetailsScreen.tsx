import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';
import RequestDetailsDocumented from './RequestDetailsStatus/RequestDetailsDocumented';
import { LoanStatusEnum } from '@/hooks/useLoanAlertProps';
import RequestDetailsInstallPayment from './RequestDetailsStatus/RequestDetailsInstallPayment';
import SupportingDocumentsUnderReview from './RequestDetailsStatus/SupportingDocumentsUnderReview';
import RequestDetailsLimeBranch from './RequestDetailsStatus/RequestDetailsLimeBranch';
import { useEffect } from 'react';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import EnhancedLoanAmount from './RequestDetailsStatus/EnhancedLoanAmount';
import RejectedEnhanceLoanDetails from './RequestDetailsStatus/RejectedEnhanceLoanDetails';

const RequestDetailsScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const { type } = route.params;

  const loan = {
    adminFeesAmount: 1500, // Example amount in EGP
    interestRate: 7.5, // Example interest rate in percentage
    tenorApplied: 24, // Example tenor in months
    installmentAmount: 5000, // Example installment amount in EGP
  };

  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: {
        display: 'none',
      },
    });

    return () =>
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
  }, [navigation]);

  if (!loan) {
    return null;
  }
  return (
    <SafeScreen
      title={'Loan details'}
      displayBackIcon
      style={{ backgroundColor: '#F8FCFC' }}>
      {type === LoanStatusEnum.ASSESSMENT_POOR_ISCORE && (
        <SupportingDocumentsUnderReview />
      )}
      {type === LoanStatusEnum.ENHANCED_REQUEST_UNDER_REVIEW && (
        <RequestDetailsDocumented /> // to be changed with the screen
      )}
      {type === LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW && (
        <RequestDetailsDocumented navigation={navigation} />
      )}
      {(type === LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION ||
        type === LoanStatusEnum.INITIAL_PRE_APPROVED_AMOUNT) && (
        <RequestDetailsInstallPayment navigation={navigation} />
      )}
      {type === LoanStatusEnum.DOCUMENTS_REQUIRED && (
        <RequestDetailsLimeBranch navigation={navigation} />
      )}
      {type === LoanStatusEnum.ENHANCED_PRE_APPROVED_AMOUNT && (
        <EnhancedLoanAmount navigation={navigation} />
      )}
      {type === LoanStatusEnum.REJECTED_ENHANCE_LOAN && (
        <RejectedEnhanceLoanDetails navigation={navigation} route={route} />
      )}
    </SafeScreen>
  );
};

export default RequestDetailsScreen;
