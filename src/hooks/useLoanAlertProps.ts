import {
  AlertCardProps,
  AlertCardStatusEnum,
} from '@/components/molecules/AlertCard';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from './useCurrentUser';

export enum LoanStatusEnum {
  ENHANCEMENT_REQUEST_UNDER_REVIEW = 'ENHANCEMENT_REQUEST_UNDER_REVIEW',
  ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION = 'ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION',

  ENHANCED_PRE_APPROVED_AMOUNT = 'ENHANCED_PRE_APPROVED_AMOUNT',
  INITIAL_PRE_APPROVED_AMOUNT = 'INITIAL_PRE_APPROVED_AMOUNT',
  BOOKING_IN_TRANSIT = 'BOOKING_IN_TRANSIT',

  SIGN_CONTRACT = 'SIGN_CONTRACT',

  BLOCKED = 'BLOCKED',

  EXPIRED = 'EXPIRED',

  DOCUMENT_REQUESTED = 'DOCUMENT_REQUESTED',
}
export const useLoanAlertProps = (
  loan: Loan,
  presentEnhanceToast?: () => void,
): Omit<AlertCardProps, 'customStyle'> => {
  const { t, i18n } = useTranslation(['loan']);

  const { user } = useCurrentUser();
  const alertProps = useMemo(() => {
    const statusProps: Omit<AlertCardProps, 'customStyle'> = {
      title: t(`status_card.${loan.status}.title`, ''),
      description: t(`status_card.${loan.status}.description`, ''),
      buttonText: t(`status_card.${loan.status}.button_text`, ''),
      status: AlertCardStatusEnum.INFO, // default
    };
    switch (loan.status) {
      case LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION: {
        statusProps.status = AlertCardStatusEnum.PENDING;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
              type: LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION,
            },
          );
        break;
      }
      case LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW: {
        statusProps.status = AlertCardStatusEnum.PENDING;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            { loan, type: LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW },
          );
        break;
      }
      case LoanStatusEnum.BOOKING_IN_TRANSIT: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
        break;
      }
      case LoanStatusEnum.ENHANCED_PRE_APPROVED_AMOUNT:
      case LoanStatusEnum.INITIAL_PRE_APPROVED_AMOUNT: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
        statusProps.description = t(`status_card.${loan.status}.description`, {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: loan?.['amountApplied'],
        });
        break;
      }
      case LoanStatusEnum.SIGN_CONTRACT: {
        statusProps.status = AlertCardStatusEnum.INFO;
        statusProps.description = t(`status_card.${loan.status}.description`, {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: loan?.['amountApplied'],
        });
        break;
      }
      case LoanStatusEnum.EXPIRED: {
        statusProps.status = AlertCardStatusEnum.EXPIRED;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN);
        break;
      }
      case LoanStatusEnum.DOCUMENT_REQUESTED: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = () => {
          presentEnhanceToast?.();
        };
        break;
      }
      default:
        console.error('Loan status not supported');
    }

    return {
      ...statusProps,
      buttonText:
        statusProps.buttonText === '' ? undefined : statusProps.buttonText,
    };
  }, [loan.status, i18n, user, navigationRef?.current]);

  return alertProps;
};
