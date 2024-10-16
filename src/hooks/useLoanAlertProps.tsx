import {
  AlertCardProps,
  AlertCardStatusEnum,
} from '@/components/molecules/AlertCard';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from './useCurrentUser';
import { View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { ExpiredIcon } from '@/components/atoms/Icons';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useDispatch, useSelector } from 'react-redux';
import { OnboardingForms } from '@/enums/Workflows';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { formatCurrency } from '@/helpers/utils';
import { LoanRequest } from '@/types/schemas/loan';
import moment from 'moment-timezone';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';

//TODO: move to enums
export enum LoanStatusEnum {
  REJECTED = 'REJECTED',
  BLOCKED = 'BLOCKED',
  EXPIRED = 'EXPIRED',
  ASSESSMENT_PRE_APPROVED_AMOUNT = 'ASSESSMENT_PRE_APPROVED_AMOUNT',
  RETURNED_TO_CUSTOMER = 'RETURNED_TO_CUSTOMER',
  ENHANCEMENT_REQUEST_UNDER_REVIEW = 'ENHANCEMENT_REQUEST_UNDER_REVIEW',
  ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION = 'ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION',
  ENHANCE_UNDER_REVIEW = 'ENHANCE_UNDER_REVIEW',
  REJECTED_ENHANCE_LOAN = 'REJECTED_ENHANCE_LOAN',
  ENHANCED_PRE_APPROVED_AMOUNT = 'ENHANCED_PRE_APPROVED_AMOUNT',
  INITIAL_PRE_APPROVED_AMOUNT = 'INITIAL_PRE_APPROVED_AMOUNT',
  GENERATE_CONTRACT = 'GENERATE_CONTRACT',
  UPLOAD_CONTRACT = 'UPLOAD_CONTRACT',
  SIGN_CONTRACT = 'SIGN_CONTRACT',
  DOWNLOAD_CONTRACT = 'DOWNLOAD_CONTRACT',
  DOCUMENT_REQUESTED = 'DOCUMENT_REQUESTED',
  RISK_AGENT_REVIEW = 'RISK_AGENT_REVIEW',
  OPS_REVIEW = 'OPS_REVIEW',
  SCHOOL_CODING = 'SCHOOL_CODING',
  DOCUMENTS_REQUIRED = 'DOCUMENTS_REQUIRED',
}

export const useLoanAlertProps = (
  loan: LoanRequest,
  props: {
    presentEnhanceToast?: () => void;
    presentRequiredDocs?: () => void;
    presentPoorRequiredDocs?: () => void;
  },
): Omit<AlertCardProps, 'customStyle'> => {
  const { t, i18n } = useTranslation(['loan']);
  const { layout, gutters, colors } = useTheme();
  const { user } = useCurrentUser();
  const dispatch = useDispatch();

  const task: Task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const enhancementOnPress = async (): Promise<void> => {
    const activeTask =
      (await CustomBusinessProcessModule.getActiveOnboarding()) as Task;
    dispatch(
      BusinessProcessModule.actions.startProcessSuccessAction(activeTask),
    );

    if (
      activeTask?.form &&
      typeof activeTask.form === 'string' &&
      JSON.parse(activeTask.form)?.name !==
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN);
    } else {
      navigationRef?.current?.navigate(Pages.LOAN_ONBOARDING_REQUEST_DETAILS, {
        loan,
        type: loan.status,
      });
    }
  };

  const alertProps = useMemo(() => {
    const statusProps: Omit<AlertCardProps, 'customStyle'> = {
      title: t(`status_card.${loan.status}.title`, ''),
      description: t(`status_card.${loan.status}.description`, ''),
      buttonText: t(`status_card.${loan.status}.button_text`, ''),
      status: AlertCardStatusEnum.INFO, // default
    };

    switch (loan.status) {
      case LoanStatusEnum.REJECTED:
      case LoanStatusEnum.BLOCKED: {
        statusProps.status = AlertCardStatusEnum.INFO;
        statusProps.bottomTipComonent = (
          <View
            style={[
              layout.row,
              layout.justifyStart,
              gutters.columnGap_3,
              layout.rowHCenter,
              layout.itemsCenter,
            ]}>
            <ExpiredIcon
              color={colors.gray200}
              height={moderateScale(14)}
              width={moderateScale(14)}
            />
            <BaseText variant={TextVariant.S} color={'gray500'}>
              {t(`status_card.${loan.status}.tip_text`)}
            </BaseText>
          </View>
        );
        break;
      }
      case LoanStatusEnum.EXPIRED: {
        statusProps.status = AlertCardStatusEnum.EXPIRED;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN);
        break;
      }
      case LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT:
      case LoanStatusEnum.ENHANCE_UNDER_REVIEW:
      case LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION: {
        statusProps.status = AlertCardStatusEnum.PENDING;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
              type: loan.status,
            },
          );
        break;
      }
      case LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW: {
        statusProps.status = AlertCardStatusEnum.PENDING;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            { loan, type: loan.status },
          );
        break;
      }
      case LoanStatusEnum.ENHANCED_PRE_APPROVED_AMOUNT: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
        const principalPreApprovedAmount = loan.incomes.find(
          income => income.isEnhancedIncome,
        )?.principalPreApprovedAmount;
        statusProps.descriptionValues = {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: formatCurrency(principalPreApprovedAmount ?? 0, true),
        };
        statusProps.onButtonPress = enhancementOnPress;
        break;
      }
      case LoanStatusEnum.INITIAL_PRE_APPROVED_AMOUNT: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
        statusProps.descriptionValues = {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: formatCurrency(
            Number(loan?.['principalAccordedAmount']),
            true,
          ),
        };
        statusProps.onButtonPress = enhancementOnPress;
        break;
      }
      case LoanStatusEnum.SIGN_CONTRACT: {
        statusProps.status = AlertCardStatusEnum.INFO;
        statusProps.descriptionValues = {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: formatCurrency(
            Number(loan?.['principalAccordedAmount']),
            true,
          ),
        };
        break;
      }
      case LoanStatusEnum.RETURNED_TO_CUSTOMER: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = () => {
          dispatch(
            BusinessProcessModule.actions.startProcessSuccessAction(task),
          );
          props?.presentEnhanceToast?.();
        };
        break;
      }
      case LoanStatusEnum.DOCUMENT_REQUESTED: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = () => {
          if (loan?.iscoreDetails?.iscoreCustomerCategory === 'POOR') {
            props?.presentPoorRequiredDocs?.();
            return;
          }
          props?.presentEnhanceToast?.();
        };
        break;
      }
      case LoanStatusEnum.REJECTED_ENHANCE_LOAN: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
              type: loan.status,
            },
          );
        break;
      }
      case LoanStatusEnum.DOCUMENTS_REQUIRED: {
        statusProps.status = AlertCardStatusEnum.SUCCESS;
        statusProps.descriptionValues = {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: formatCurrency(
            Number(loan?.['principalApprovedAmount']),
            true,
          ),
          date: loan?.createdDate
            ? moment(loan.createdDate, 'DD/MM/YYYY HH:mm')
                .add(30, 'days')
                .format('D MMM')
            : '-',
        };
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
              type: loan.status,
            },
          );
        break;
      }
      case LoanStatusEnum.GENERATE_CONTRACT:
      case LoanStatusEnum.DOWNLOAD_CONTRACT:
      case LoanStatusEnum.UPLOAD_CONTRACT: {
        statusProps.status = AlertCardStatusEnum.SUCCESS;
        statusProps.descriptionValues = {
          userName:
            user?.userApp?.user?.firstName ?? user?.userApp?.user?.firstNameAr,
          amount: formatCurrency(
            Number(loan?.['principalApprovedAmount']),
            true,
          ),
        };
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
              type: loan.status,
            },
          );
        break;
      }
      case LoanStatusEnum.RISK_AGENT_REVIEW:
      case LoanStatusEnum.OPS_REVIEW:
      case LoanStatusEnum.SCHOOL_CODING: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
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
