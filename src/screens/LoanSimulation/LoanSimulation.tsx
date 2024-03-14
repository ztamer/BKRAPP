import React, { useEffect } from 'react';
import { SafeScreen, TaskScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { updateOnboardingProcessStepAction } from '@/store/localStore/userIdentityStore/action';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';

const LoanSimulationScreen = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const dispatch = useDispatch();
  useEffect(() => {
    if (task && task.form) {
      if (task.form && typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    }
  }, [task]);
  useEffect(() => {
    if (currentOnboardingStep) {
      if (currentOnboardingStep === OnboardingForms.VALIFY_FORM) {
        navigation.navigate(Pages.SCANNER_SCREEN);
      } else if (
        currentOnboardingStep ===
        OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM
      ) {
        navigation.navigate(Pages.USER_INFORMATION_SCREEN);
      }
    }
  }, [currentOnboardingStep]);
  const startOnboardingProcess = () => {
    dispatch(
      BusinessProcessModule.actions.startProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {},
        },
      }),
    );
  };
  const levelDetails: MerchantBranchAcademicYearDto =
    route.params?.academicLevel;
  const loanRequestMapper = () => {
    return {
      ...levelDetails,
      requested_amount: levelDetails.tuitionFees.maxAmount,
    };
  };
  const loanRequestAdditionalData = loanRequestMapper();
  return (
    <SafeScreen title={'Loan calculator'} displayBackIcon>
      {task &&
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM && (
          <TaskScreen
            taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
            task={task}
            isLoading={isTaskLoading}
            clear={() => {
              console.log('************clear**********************');
            }}
            onCustomEvent={startOnboardingProcess}
            additionalData={loanRequestAdditionalData}
            ocrUser={loanRequestAdditionalData}
          />
        )}
    </SafeScreen>
  );
};
export default LoanSimulationScreen;
