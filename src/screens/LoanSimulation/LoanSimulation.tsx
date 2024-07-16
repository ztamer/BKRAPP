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
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { AlertModule } from '@/store/localStore';
import { CommonActions } from '@react-navigation/native';
import { Platform } from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';

const LoanSimulationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const dispatch = useDispatch();
  const { backgrounds, colors } = useTheme();
  useEffect(() => {
    if (task && task.form) {
      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    } else if (task && task.status) {
      if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS) {
        navigation.navigate(Pages.USER_INFORMATION_SCREEN);
        return;
      }
      dispatch(
        AlertModule.actions.showAlertAction({
          type: ErrorMsgTypes.Process,
          message: task.status ?? '',
        }),
      );
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        }),
      ); // TODO should navigate on alert hide action
    }
  }, [task]);

  useEffect(() => {
    if (
      currentOnboardingStep &&
      currentOnboardingStep !== OnboardingForms.REGISTRATION_FORM &&
      currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM
    ) {
      if (
        currentOnboardingStep === OnboardingForms.VALIFY_FORM ||
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS
      ) {
        navigation.navigate(Pages.SCANNER_SCREEN);
      }
    }
  }, [currentOnboardingStep]);
  const startOnboardingProcess = () => {
    dispatch(
      BusinessProcessModule.actions.startProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
      }),
    );
  };
  const loanRequestMapper = () => {
    return {
      os_version: Platform.Version,
      os_type: Platform.OS,
      academic_year_id: levelDetails.academicYear?.id,
      merchant_branch_id: levelDetails.merchantBranchId,
    };
  };
  const loanRequestAdditionalData = loanRequestMapper();
  return (
    <SafeScreen
      title={'Loan calculator'}
      displayBackIcon
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }>
      {task && (
        // (currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM ||
        //   currentOnboardingStep === OnboardingForms.REGISTRATION_FORM) &&
        <TaskScreen
          taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
          task={task}
          clear={() => {
            console.log('clear action');
            dispatch(BusinessProcessModule.actions.clearTask());
          }}
          isLoading={isTaskLoading}
          onCustomEvent={startOnboardingProcess}
          additionalData={loanRequestAdditionalData}
          ocrUser={loanRequestAdditionalData}
          bgColor={
            currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
              ? colors.surfaceLime
              : undefined
          }
          submissionData={{
            processInstanceId: '7fd9b2b3-42b2-11ef-a2ae-8a4c9b687bd4',
            requestAmount: 50000,
          }}
        />
      )}
    </SafeScreen>
  );
};
export default LoanSimulationScreen;
