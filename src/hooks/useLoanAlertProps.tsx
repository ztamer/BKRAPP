import {
  AlertCardProps,
  AlertCardStatusEnum,
} from '@/components/molecules/AlertCard';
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
import { useDispatch } from 'react-redux';
import { OnboardingForms } from '@/enums/Workflows';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { formatCurrency } from '@/helpers/utils';
import { LoanRequest } from '@/types/schemas/loan';
import moment from 'moment-timezone';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { useLanguageOrientation } from './useLanguageOrientation';

export const useLoanAlertProps = (
  loan: LoanRequest,
  props: {
    presentEnhanceDocs?: () => void;
    presentRequiredDocs?: () => void;
    presentPoorRequiredDocs?: () => void;
  },
): Omit<AlertCardProps, 'customStyle'> => {
  const { t } = useTranslation(['loan', 'common']);
  const { layout, gutters, colors } = useTheme();
  const { user, isUserAuthenticated } = useCurrentUser();
  const dispatch = useDispatch();
  const { isRTL } = useLanguageOrientation();

  const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';

  const enhancementOnPress = async (): Promise<void> => {
    const activeTask: Task =
      await CustomBusinessProcessModule.getActiveOnboarding(mode);
    dispatch(
      BusinessProcessModule.actions.startProcessSuccessAction(activeTask),
    );

    if (
      activeTask?.form &&
      typeof activeTask.form === 'string' &&
      JSON.parse(activeTask.form)?.name !==
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName: t('common:HomeScreen'),
      });
    } else {
      navigationRef?.current?.navigate(Pages.LOAN_ONBOARDING_REQUEST_DETAILS, {
        loan,
      });
    }
  };

  const alertProps = (_isRTL?: boolean) => {
    const statusProps: Omit<AlertCardProps, 'customStyle'> = {
      title: t(`status_card.${loan.status}.title`, ''),
      description: t(`status_card.${loan.status}.description`, {
        period: loan?.nbrBlockedDays,
      }),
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
              layout.rowHCenter,
              layout.justifyStart,
              _isRTL && layout.rowReverse,
              gutters.columnGap_5,
              layout.itemsCenter,
            ]}>
            <ExpiredIcon
              color={colors.gray200}
              height={moderateScale(14)}
              width={moderateScale(14)}
            />
            <BaseText variant={TextVariant.S} color={'gray500'}>
              {t(`status_card.${loan.status}.tip_text`, {
                period: loan?.nbrBlockedDays,
              })}
            </BaseText>
          </View>
        );
        break;
      }
      case LoanStatusEnum.EXPIRED: {
        statusProps.status = AlertCardStatusEnum.EXPIRED;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
            previousScreenName: t('common:HomeScreen'),
          });
        break;
      }
      case LoanStatusEnum.RESTRICTED_OCCUPATION: {
        statusProps.status = AlertCardStatusEnum.INFO;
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
            },
          );
        break;
      }
      case LoanStatusEnum.ENHANCEMENT_REQUEST_UNDER_REVIEW: {
        statusProps.status = AlertCardStatusEnum.PENDING;
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            { loan },
          );
        break;
      }
      case LoanStatusEnum.ENHANCED_PRE_APPROVED_AMOUNT: {
        statusProps.status = AlertCardStatusEnum.SCHEDULED;
        const principalPreApprovedAmount = loan?.principalAccordedAmount;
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
        statusProps.onButtonPress = props?.presentPoorRequiredDocs;
        break;
      }
      case LoanStatusEnum.ENHANCE_RETURNED_TO_CUSTOMER: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = props?.presentEnhanceDocs;
        break;
      }
      case LoanStatusEnum.DOCUMENT_REQUESTED: {
        statusProps.status = AlertCardStatusEnum.UPLOAD;
        statusProps.onButtonPress = () => {
          if (
            loan?.iscoreDetails?.iscoreCustomerCategory === 'POOR' ||
            loan?.iscoreDetails?.iscoreCustomerCategory === 'NOT_HIT'
          ) {
            props?.presentPoorRequiredDocs?.();
            return;
          }
          props?.presentEnhanceDocs?.();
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
          date: loan?.iscoreDetails?.createdDate
            ? moment(loan.iscoreDetails.createdDate, 'DD/MM/YYYY HH:mm')
                .add(30, 'days')
                .format('D MMM')
            : '-',
        };
        statusProps.onButtonPress = () =>
          navigationRef?.current?.navigate(
            Pages.LOAN_ONBOARDING_REQUEST_DETAILS,
            {
              loan,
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
  };

  return alertProps(isRTL);
};
