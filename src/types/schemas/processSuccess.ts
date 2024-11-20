import { Pages } from '@/enums/Pages';

type SuccessScreenKey = 'enhance_doc' | 'upload_doc' | 'payment_plan';

type SuccessScreenPages =
  | Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN
  | Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS
  | Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN;

const successScreenMap: Record<SuccessScreenKey, SuccessScreenPages> = {
  enhance_doc: Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN,
  upload_doc: Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS,
  payment_plan: Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN,
};

export { type SuccessScreenKey, type SuccessScreenPages, successScreenMap };
