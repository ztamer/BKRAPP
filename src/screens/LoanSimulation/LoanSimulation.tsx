import React, { useEffect } from 'react';
import { useTheme } from '@/theme';
import { TaskScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { AcademicLevel } from '@/types/schemas/merchant';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useFormTitleAndSubtitle } from '@/hooks/useFormTitleAndSubtitle';
import { View } from 'react-native';

const LoanSimulationScreen = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { fonts } = useTheme();
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const { title, subtitle } = useFormTitleAndSubtitle();
  const dispatch = useDispatch();
  useEffect(() => {
    if (
      task &&
      task.data &&
      (task.data.name === OnboardingForms.VALIFY_FORM ||
        task.data.form_name === OnboardingForms.VALIFY_FORM)
    ) {
      console.log('NAVIGATE TO SCANNER !');
      navigation.navigate(Pages.SCANNER_SCREEN);
    }
  }, [task]);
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
  const levelDetails: AcademicLevel = route.params?.academicLevel || {
    id: 3,
    subLevelTitle: 'KG3',
    fees: '300.000',
  };
  const loanRequestMapper = () => {
    return { ...levelDetails, requested_amount: levelDetails.fees };
  };
  const loanRequestAdditionalData = loanRequestMapper();
  return (
    <View>
      {task && task?.data?.name !== OnboardingForms.VALIFY_FORM && (
        <TaskScreen
          taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
          task={task}
          isLoading={isTaskLoading}
          clear={() => {
            console.log('************clear**********************');
          }}
          title={title}
          titleStyle={[
            fonts.size_32,
            fonts.bold,
            fonts.textLeft,
            fonts.textSecondary,
          ]}
          onCustomEvent={startOnboardingProcess}
          additionalData={loanRequestAdditionalData}
          ocrUser={loanRequestAdditionalData}
          subTitle={subtitle}
          subTitleStyle={[fonts.dark]}
        />
      )}
    </View>
  );
};
export default LoanSimulationScreen;
