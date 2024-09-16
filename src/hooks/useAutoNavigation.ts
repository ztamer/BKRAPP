import { Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { LoaderModule } from '@/store/localStore';
import { useNavigation } from '@react-navigation/native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useAutoNavigation = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const hasNavigated = useRef(false);

  const [shouldNavigateToHome, setShouldNavigateToHome] = useState(false);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const getFormError = useSelector(
    BusinessProcessModule.selectors.getProcessFormErrorSelector,
  );

  useEffect(() => {
    dispatch(LoaderModule.actions.hideLoaderAction());
    hasNavigated.current = true;
  }, [getFormError]);

  const getActiveLoanForm = async () => {
    try {
      const taskForm = await CustomBusinessProcessModule.getActiveOnboarding();
      dispatch(
        BusinessProcessModule.actions.getProcessFormSuccessAction(taskForm),
      );
      dispatch(LoaderModule.actions.hideLoaderAction());
    } catch (error) {
      dispatch(BusinessProcessModule.actions.getProcessFormFailedAction(error));
    }
  };

  useEffect(() => {
    if (hasNavigated.current) {
      return;
    }

    dispatch(LoaderModule.actions.showLoaderAction());

    getActiveLoanForm();
  }, []);

  useEffect(() => {
    if (task && task.form && !hasNavigated.current) {
      //has process in progress
      const parsedForm = JSON.parse(task.form as string);

      if (
        parsedForm.key !== OnboardingForms.LOAN_SIMULATION_FORM &&
        parsedForm.key !== OnboardingForms.CONGRATULATION_SCREEN_MOBILE &&
        parsedForm.key !== OnboardingForms.FINISH &&
        parsedForm.key !== OnboardingForms.PAYMENT_PLAN &&
        parsedForm.key !== OnboardingForms.EDIT_PAYMENT_PLAN &&
        parsedForm.key !== OnboardingForms.ENHANCE_LOAN &&
        task?.status !== 'OPENED'
      ) {
        dispatch(
          BusinessProcessModule.actions.startProcessAction({
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            request: {
              additionalData: {},
            },
          }),
        );
        //@ts-ignore
        navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
      } else {
        setShouldNavigateToHome(true);
      }
      hasNavigated.current = true;
    } else {
      setShouldNavigateToHome(true);
    }
  }, [task]);

  return {
    shouldNavigateToHome,
  };
};

export default useAutoNavigation;
