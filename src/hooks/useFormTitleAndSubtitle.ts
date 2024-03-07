import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { OnboardingForms } from '@/enums/Workflows';

export const useFormTitleAndSubtitle = () => {
  const { t } = useTranslation('formio');
  const currentStepForm = useSelector(getCurrentStepSelector);
  switch (currentStepForm) {
    case OnboardingForms.VALIFY_FORM:
      return {
        title: t('NID_form_title'),
        subtitle: t('NID_form_subtitle'),
      };
    case OnboardingForms.REGISTRATION_FORM:
      return {
        title: t('Registration_Form_title'),
        subtitle: t('Registration_Form_subtitle'),
      };
    case OnboardingForms.LOAN_SIMULATION_FORM:
      return {
        title: t('Loan_Simulation_Form_title'),
        subtitle: t('Loan_Simulation_Form_subtitle'),
      };
    case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
      return {
        title: t('AdditionalDetails_Form_title'),
        subtitle: t('AdditionalDetails_Form_subtitle'),
      };
    default:
      return {
        title: 'Unknown title',
        subtitle: 'Unknown subtitle',
      };
  }
};
