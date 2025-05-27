import { Navigator, Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { useNavigation } from '@react-navigation/native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrentUser } from '../useCurrentUser';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

const useAutoNavigation = (resetGetForm?: boolean) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { isUserAuthenticated } = useCurrentUser();

  const hasNavigated = useRef(false);

  const [shouldNavigateToHome, setShouldNavigateToHome] = useState(false);
  const [finished, setFinished] = useState(false);

  const task: Task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const getFormError = useSelector(
    BusinessProcessModule.selectors.getProcessFormErrorSelector,
  );

  const parsedForm = task?.form ? JSON.parse(task.form) : {};
  const shouldOpenOnboarding =
    parsedForm.key !== OnboardingForms.LOAN_SIMULATION_FORM &&
    parsedForm.key !== OnboardingForms.CONGRATULATION_SCREEN_MOBILE &&
    parsedForm.key !== OnboardingForms.FINISH &&
    parsedForm.key !== OnboardingForms.PAYMENT_PLAN &&
    parsedForm.key !== OnboardingForms.ENHANCE_LOAN &&
    parsedForm.key !== OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS &&
    task?.status !== 'OPENED';

  useEffect(() => {
    if (!resetGetForm) {
      return;
    }
    hasNavigated.current = false;
    setFinished(false);
    setShouldNavigateToHome(false);

    getActiveLoanForm();
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN', false));
  }, [resetGetForm]);

  useEffect(() => {
    if (!getFormError) {
      return;
    }
    hasNavigated.current = true;
    setShouldNavigateToHome(true);
    setFinished(true);
  }, [getFormError]);

  const getActiveLoanForm = async () => {
    try {
      const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
      const taskForm = await CustomBusinessProcessModule.getActiveOnboarding(
        mode,
      );
      dispatch(
        BusinessProcessModule.actions.getProcessFormSuccessAction(taskForm),
      );
    } catch (error) {
      dispatch(BusinessProcessModule.actions.getProcessFormFailedAction(error));
    }
  };

  useEffect(() => {
    if (hasNavigated.current) {
      return;
    }
    if (!shouldOpenOnboarding) {
      return;
    }

    getActiveLoanForm();
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN', false));
  }, []);

  useEffect(() => {
    if (task && task.form && !hasNavigated.current) {
      //has process in progress
      if (shouldOpenOnboarding) {
        dispatch(
          BusinessProcessModule.actions.startProcessAction({
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            request: {
              additionalData: {},
            },
          }),
        );
        LottieSplashScreen.hide();
        //@ts-ignore
        navigation.navigate(Navigator.APP, {
          screen: Navigator.HOME,
          params: {
            screen: Pages.LOAN_SIMULATION_SCREEN,
          },
        });
      } else if (parsedForm.key === OnboardingForms.LOAN_SIMULATION_FORM) {
        setFinished(true);
      } else if (parsedForm.key !== OnboardingForms.LOAN_SIMULATION_FORM) {
        setShouldNavigateToHome(true);
        setFinished(true);
      }
      hasNavigated.current = true;
    } else if (task?.status === 'OPENED' && !task.form) {
      setShouldNavigateToHome(true);
      hasNavigated.current = true;
      setFinished(true);
    }
  }, [task]);

  return {
    shouldNavigateToHome,
    finished,
  };
};

export default useAutoNavigation;
