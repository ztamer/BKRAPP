import { ErrorMsgTypes } from '@/enums/CustomToast';
import { Pages } from '@/enums/Pages';
import {
  businessCodes,
  exceptionProcessErrorEnum,
  exitReasons,
  ProcessErrorEnum,
} from '@/enums/ProcessErrors';
import { OnboardingForms } from '@/enums/Workflows';
import { AlertModule, DecisionTablesModule } from '@/store/localStore';
import {
  setFinalLoaderAction,
  updateOnboardingProcessStepAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  ProcessErrorExitReason,
  ProcessExceptionBusinessCode,
} from '@/types/schemas/processErrors';
import {
  SuccessScreenKey,
  successScreenMap,
} from '@/types/schemas/processSuccess';
import {
  RouteProp,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useOnboardingStepper from './useOnboardingStepper';
import { FabTask } from '@/types/schemas/types';
import { getFinalLoaderSelector } from '@/store/localStore/userIdentityStore/selectors';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppParamList } from '@/types/navigation';
import { useLanguageOrientation } from '../useLanguageOrientation';

const useOnboardingTaskLogic = (
  releaseNavigation: () => void,
  loanRequestAdditionalData?: Record<string, any>,
) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const navigation =
    useNavigation<
      StackNavigationProp<AppParamList, Pages.LOAN_SIMULATION_SCREEN>
    >();
  const route =
    useRoute<RouteProp<AppParamList, Pages.LOAN_SIMULATION_SCREEN>>();

  const { updateStepper } = useOnboardingStepper();

  const task: FabTask = useSelector(
    BusinessProcessModule.selectors.taskSelector,
  );
  const finalLoaderSelector = useSelector(getFinalLoaderSelector);
  const { isRTL } = useLanguageOrientation();

  useEffect(() => {
    if (!task) return;
    if (!isFocused) return;

    const {
      form,
      data,
      businessCode,
      message,
      status,
      exitReason,
      successScreen,
    } = task;

    const handleProcessError = (
      errorType: ProcessErrorEnum,
      errorMessage?: string,
    ) => {
      if (errorType === ProcessErrorEnum.age) {
        dispatch(DecisionTablesModule.actions.getMinAgeAction());
      }

      releaseNavigation();
      setTimeout(() => {
        navigation.replace(Pages.PROCESS_ERROR, {
          errorType,
          errorMessage,
        });
      }, 500);
      setTimeout(() => {
        dispatch(BusinessProcessModule.actions.clearTask());
        dispatch(updateOnboardingProcessStepAction(null));
      }, 700);
    };

    const handleExitReason = (
      currentExitReason: ProcessErrorExitReason | undefined,
    ) => {
      if (currentExitReason && exitReasons.includes(currentExitReason)) {
        handleProcessError(exceptionProcessErrorEnum[currentExitReason]);
      }
    };

    const handleStatusFinished = () => {
      handleExitReason(exitReason);
    };

    const handleStatusOpened = () => {
      if (successScreen && successScreenMap[successScreen]) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(
            successScreenMap[successScreen],
            successScreen === ('payment_plan' as SuccessScreenKey)
              ? {
                  isDelinquent: loanRequestAdditionalData?.isDelinquent,
                  hasUpdatedAddress:
                    loanRequestAdditionalData?.hasUpdatedAddress,
                  userName: isRTL
                    ? task?.data?.form_first_name
                    : task?.data?.form_first_name_en ??
                      loanRequestAdditionalData?.form_first_name,
                }
              : undefined,
          );
        }, 500);
        setTimeout(() => {
          dispatch(BusinessProcessModule.actions.clearTask());
        }, 600);
      }

      handleExitReason(exitReason);
    };

    const handleAlertForStatus = () => {
      if (status && status !== 'OPENED') {
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Process,
            message: status,
          }),
        );
        dispatch(BusinessProcessModule.actions.clearTask());
      }
    };

    const handleTaskForm = () => {
      if (typeof form === 'string') {
        const taskObject: Record<string, any> & { name: string } =
          JSON.parse(form);
        updateStepper(taskObject?.name);

        if (taskObject?.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
          if (finalLoaderSelector) {
            dispatch(setFinalLoaderAction(false));
          }
          releaseNavigation();
          setTimeout(() => {
            navigation.replace(Pages.CONGRATS);
          }, 500);
        }
        dispatch(updateOnboardingProcessStepAction(taskObject?.name));
      } else if (form) {
        dispatch(
          updateOnboardingProcessStepAction(
            (form as Record<string, any> & { name: string }).name,
          ),
        );
      }
    };

    const handleBusinessCodeProcessError = (
      currentBusinessCode: ProcessExceptionBusinessCode | undefined,
      currentForm: string | undefined,
      currentMessage: string | undefined,
    ) => {
      if (
        currentBusinessCode &&
        businessCodes.includes(currentBusinessCode) &&
        !currentForm
      ) {
        handleProcessError(
          exceptionProcessErrorEnum[currentBusinessCode],
          currentMessage,
        );
      }
    };

    if (
      data?.form_name === OnboardingForms.POOR_UPLOAD_DOC &&
      !route.params?.isDoneEnhancingPoor
    ) {
      dispatch(setFinalLoaderAction(false));
      releaseNavigation();
      setTimeout(() => {
        navigation.navigate(Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN);
      }, 500);
    } else {
      handleTaskForm();
      handleBusinessCodeProcessError(businessCode, form, message);

      handleStatusFinished();
      if (status === 'OPENED') {
        handleStatusOpened();
      } else {
        handleAlertForStatus();
      }
    }
  }, [task, route.params?.isDoneEnhancingPoor, isFocused]);
};

export default useOnboardingTaskLogic;
