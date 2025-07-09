import React, { FC, useRef, useState } from 'react';
import AlertCard, {
  AlertCardProps,
  LoanCardSkeleton,
} from '@/components/molecules/AlertCard';
import { useLoanAlertProps } from '@/hooks/useLoanAlertProps';
import EnhanceLoanBottomSheet from '../BottomSheets/EnhanceLoanBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { useDispatch, useSelector } from 'react-redux';
import LoanSupportingDocsBottomSheet from '../BottomSheets/LoanSupportingDocuments';
import { LoanRequest } from '@/types/schemas/loan';
import PoorSupportingDocsBottomSheet from '../BottomSheets/PoorSupportingDocuments';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { useTranslation } from 'react-i18next';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { LookupModule } from '@/store/localStore';

interface LoanCardProps extends Pick<AlertCardProps, 'customStyle'> {
  loan: LoanRequest;
}

const LoanCard: FC<LoanCardProps> = ({ loan, ...props }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const { isUserAuthenticated } = useCurrentUser();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);
  const loanSupportingDocsBottomSheetRef = useRef<BottomSheetModal>(null);
  const poorSupportingDocsBottomSheetRef = useRef<BottomSheetModal>(null);

  const [enhanceDisabled, setEnhanceDisabled] = useState(false);

  const isLookupLoading = useSelector(
    LookupModule.selectors.lookupLoadingSelector,
  );

  const presentEnhanceDocs = () => {
    enhanceBottomSheetRef.current?.present();
  };
  const presentRequiredDocs = () => {
    loanSupportingDocsBottomSheetRef.current?.present();
  };
  const presentPoorRequiredDocs = () => {
    poorSupportingDocsBottomSheetRef.current?.present();
  };

  const closeEnhanceToast = () => {
    enhanceBottomSheetRef.current?.close();
  };
  const closePoorRequiredDocs = () => {
    poorSupportingDocsBottomSheetRef.current?.close();
  };

  const alertProps = useLoanAlertProps(loan, {
    presentEnhanceDocs,
    presentRequiredDocs,
    presentPoorRequiredDocs,
  });

  const openEnhance = async () => {
    setEnhanceDisabled(true);

    const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
    const activeTask: Task =
      await CustomBusinessProcessModule.getActiveOnboarding(mode);

    if (
      activeTask?.form &&
      typeof activeTask.form === 'string' &&
      JSON.parse(activeTask.form)?.name !==
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      //we are not in congrats, don't continue process
      dispatch(
        BusinessProcessModule.actions.startProcessSuccessAction(activeTask),
      );

      navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneEnhancingPoor: true,
        previousScreenName: t('common:HomeScreen'),
      });
      closeEnhanceToast();
      setEnhanceDisabled(false);
      return;
    }

    //we are in congrats screen, continue process
    dispatch(BusinessProcessModule.actions.clearTask());
    setTimeout(() => {
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: { ...activeTask.data, plan: 'false' },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId: activeTask.taskId,
          },
          id: activeTask.taskId,
        }),
      );

      navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneEnhancingPoor: true,
        previousScreenName: t('common:HomeScreen'),
      });
      closeEnhanceToast();
      setEnhanceDisabled(false);
    }, 500);
  };

  const openSupportingDocs = async () => {
    const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
    const task: Task = await CustomBusinessProcessModule.getActiveOnboarding(
      mode,
    );
    closePoorRequiredDocs();
    dispatch(BusinessProcessModule.actions.startProcessSuccessAction(task));
    navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
      isDoneEnhancingPoor: true,
      previousScreenName: t('common:HomeScreen'),
    });
  };

  if (!alertProps?.status) {
    return null;
  }

  if (
    loan.status === LoanStatusEnum.REJECTED &&
    !alertProps?.isCustomerBlocked
  ) {
    return null;
  }

  if (isLookupLoading) {
    return <LoanCardSkeleton />;
  }

  return (
    <>
      <AlertCard {...alertProps} customStyle={props?.customStyle} />
      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        showMembership
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        openEnhance={openEnhance}
        disabled={enhanceDisabled}
      />
      <LoanSupportingDocsBottomSheet ref={loanSupportingDocsBottomSheetRef} />
      <PoorSupportingDocsBottomSheet
        ref={poorSupportingDocsBottomSheetRef}
        title={
          loan.status === LoanStatusEnum.ENHANCE_RETURNED_TO_CUSTOMER
            ? t('enhance_bottom_sheet.title')
            : undefined
        }
        showMembership={
          loan.status === LoanStatusEnum.ENHANCE_RETURNED_TO_CUSTOMER
        }
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        onPress={openSupportingDocs}
      />
    </>
  );
};

export default LoanCard;
