import { OnboardingForms } from '@/enums/Workflows';

export const checkTaskNameToEnableStepper = (taskFn: any) => {
  const formObj =
    typeof taskFn?.form === 'string'
      ? JSON.parse(taskFn.form as string)
      : taskFn.form;
  const taskName = formObj?.name;
  switch (taskName) {
    case OnboardingForms.VALIFY_FORM:
    case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
    case OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS:
    case OnboardingForms.APPLICANT_DETAILS_V0:
      return true;
      break;
    case OnboardingForms.CONGRATULATION_SCREEN_MOBILE:
      return false;
      break;
    default:
      return false;
      break;
  }
};
