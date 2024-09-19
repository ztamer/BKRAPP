import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';
import RequestDetailsLimeBranch from './RequestDetailsLimeBranch';

const RequestDetailsScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const loan = {
    adminFeesAmount: 1500, // Example amount in EGP
    interestRate: 7.5, // Example interest rate in percentage
    tenorApplied: 24, // Example tenor in months
    installmentAmount: 5000, // Example installment amount in EGP
  };

  if (!loan) {
    return null;
  }

  return (
    <SafeScreen title={'Loan details'} displayBackIcon>
      <RequestDetailsLimeBranch navigation={navigation} />
    </SafeScreen>
  );
};

export default RequestDetailsScreen;
