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
import { useTranslation } from 'react-i18next';

const RequestDetailsScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const { type } = route.params;
  const { t } = useTranslation('loan');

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

  return (
    <SafeScreen
      title={t('Loan_Details')}
      displayBackIcon
      style={{ backgroundColor: '#F8FCFC' }}>
      {type === LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT && (
        <SupportingDocumentsUnderReview />
      )}
      {type === LoanStatusEnum.ENHANCE_UNDER_REVIEW && (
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
