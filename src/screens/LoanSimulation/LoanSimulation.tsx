import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen, TaskScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { AcademicLevel } from '@/types/schemas/merchant';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useFormTitleAndSubtitle } from '@/hooks/useFormTitleAndSubtitle';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';

const LoanSimulationScreen = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { fonts, layout } = useTheme();
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const { title, subtitle } = useFormTitleAndSubtitle();
  const dispatch = useDispatch();
  useEffect(() => {
    if (task && task.data && task.data.name === OnboardingForms.VALIFY_FORM) {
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
  const { openLink } = useLoginScreenLogic();
  const loanRequestMapper = () => {
    return { ...levelDetails, requested_amount: levelDetails.fees };
  };
  return (
    <SafeScreen>
      <View style={[layout.colVCenter, layout.fullWidth, layout.fullHeight]}>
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
            onProcessEnd={() => {
              void openLink();
            }}
            onCustomEvent={startOnboardingProcess}
            additionalData={loanRequestMapper}
            ocrUser={loanRequestMapper}
            subTitle={subtitle}
            subTitleStyle={[fonts.dark]}
          />
        )}
      </View>
    </SafeScreen>
  );
};
export default LoanSimulationScreen;
