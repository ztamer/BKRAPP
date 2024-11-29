import { OnboardingForms, Workflows } from '@/enums/Workflows';
import useTimeout from '@/hooks/useTimeout';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface IRequestDetailsMethods {
  onEnhanceSuccess?: () => void;
  onPaymentPlanSuccess?: () => void;
  onSkipUploadSuccess?: () => void;
}

const useRequestDetailsMethods = ({
  onEnhanceSuccess,
  onPaymentPlanSuccess,
  onSkipUploadSuccess,
}: IRequestDetailsMethods) => {
  const setTimeout = useTimeout();
  const dispatch = useDispatch();

  const [isPaymentPlanLoading, setIsPaymentPlanLoading] = useState(false);

  const task: Task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const formName: string =
    task?.form && typeof task.form === 'string'
      ? JSON.parse(task.form)?.name
      : '';

  useEffect(() => {
    setIsPaymentPlanLoading(
      formName !== OnboardingForms.CONGRATULATION_SCREEN_MOBILE,
    );
  }, [task]);

  const selectPaymentPlan = () => {
    if (!task) {
      return;
    }

    const { taskId } = task;
    if (formName === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            request: {
              additionalData: {
                plan: 'true',
              },
            },
            queryParams: {
              processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
              taskId,
            },
            id: taskId,
          }),
        );
      }, 300);
    }

    dispatch(getCalculatorConfigAction('EDUCATION_LOAN'));
    onPaymentPlanSuccess?.();
  };

  const openEnhance = () => {
    if (!task) {
      return;
    }

    const { taskId } = task;
    if (formName === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            request: {
              additionalData: {
                plan: 'false',
              },
            },
            queryParams: {
              processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
              taskId,
            },
            id: taskId,
          }),
        );
      }, 300);
    }

    onEnhanceSuccess?.();
  };

  const skipUpload = () => {
    if (!task) {
      return;
    }

    const { taskId } = task;
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            skip: 'true',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId,
        },
        id: taskId,
      }),
    );

    onSkipUploadSuccess?.();
  };

  return {
    selectPaymentPlan,
    openEnhance,
    skipUpload,
    isPaymentPlanLoading,
  };
};

export default useRequestDetailsMethods;
