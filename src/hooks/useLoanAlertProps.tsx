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
import { useDispatch, useSelector } from 'react-redux';
import { OnboardingForms } from '@/enums/Workflows';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { formatCurrency } from '@/helpers/utils';
import { LoanCardLookup, LoanRequest } from '@/types/schemas/loan';
import moment from 'moment-timezone';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { useLanguageOrientation } from './useLanguageOrientation';
import { Languages } from '@/enums/Languages';
import { useEffect, useState } from 'react';
import { LookupModule } from '@/store/localStore';
import { Buffer } from 'buffer';
import i18next from 'i18next';

export const useLoanAlertProps = (
  loan: LoanRequest,
  props: {
    presentEnhanceDocs?: () => void;
    presentRequiredDocs?: () => void;
    presentPoorRequiredDocs?: () => void;
  },
): Omit<AlertCardProps, 'customStyle'> & { isCustomerBlocked: boolean } => {
  const { t } = useTranslation(['loan', 'common']);
  const { layout, gutters, colors } = useTheme();
  const { user, isUserAuthenticated } = useCurrentUser();
  const { isRTL } = useLanguageOrientation();
  const dispatch = useDispatch();

  const [isCustomerBlocked, setIsCustomerBlocked] = useState<boolean>(false);

  const lookupData = useSelector(LookupModule.selectors.lookupSelector);

  const currentLookupByStatus = lookupData?.find(
    lookup => lookup.key === loan?.status,
  );
  const lookupByStatusDataString = currentLookupByStatus?.payload
    ? Buffer.from(currentLookupByStatus.payload, 'base64').toString('utf-8')
    : null;
  const lookupByStatusDataParsed: string | LoanCardLookup | null =
    lookupByStatusDataString ? JSON.parse(lookupByStatusDataString) : null;
  const lookupByStatusData =
    typeof lookupByStatusDataParsed === 'string'
      ? (JSON.parse(lookupByStatusDataParsed) as LoanCardLookup)
      : lookupByStatusDataParsed;

  const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';

  const getIsCustomerBlocked = async () => {
    try {
      const isUserBlocked =
        await CustomBusinessProcessModule.getIsCustomerBlocked();
      return isUserBlocked;
    } catch (error) {
      console.error('error getIsCustomerBlocked: ', error);
      return false;
    }
  };

  useEffect(() => {
    if (loan?.status === LoanStatusEnum.REJECTED) {
      getIsCustomerBlocked().then(isBlocked =>
        isBlocked === true
          ? setIsCustomerBlocked(true)
          : setIsCustomerBlocked(false),
      );
    }

    return () => {
      setIsCustomerBlocked(false);
    };
  }, [loan]);

  useEffect(() => {
    dispatch(
      LookupModule.actions.getLookupAction({
        category: 'card-status',
        name: 'card-status-params',
      }),
    );
  }, [loan]);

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

  const alertProps = (
    _lookupByStatusData: LoanCardLookup | null,
    _isRTL?: boolean,
  ) => {
    const statusProps: Omit<AlertCardProps, 'customStyle'> = {
      title: _lookupByStatusData?.[i18next.language as Languages]?.title ?? '',
      // @ts-ignore-next-line
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      description: t(_lookupByStatusData?.[i18next.language]?.description, {
        period: loan?.nbrBlockedDays,
      }),
      // @ts-ignore-next-line
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      buttonText: t(_lookupByStatusData?.[i18next.language]?.button_text ?? ''),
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
            {loan?.nbrBlockedDays && (
              <>
                <ExpiredIcon
                  color={colors.gray200}
                  height={moderateScale(14)}
                  width={moderateScale(14)}
                />
                <BaseText variant={TextVariant.S} color={'gray500'}>
                  {
                    // @ts-ignore-next-line
                    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                    t(_lookupByStatusData?.[i18next.language]?.tip_text, {
                      period: loan?.nbrBlockedDays,
                    })
                  }
                </BaseText>
              </>
            )}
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
            ? moment(loan.iscoreDetails.createdDate)
                .locale(isRTL ? Languages.AR : Languages.EN)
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
      case LoanStatusEnum.TECHNICAL_ERROR:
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

  return { ...alertProps(lookupByStatusData, isRTL), isCustomerBlocked };
};
