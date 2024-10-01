import { OnboardingForms, Workflows } from '@/enums/Workflows';
import globalApplicationContext from '@/store/globalApplicationContext';
import { UserIdentityModule } from '@/store/localStore';
import { BusinessProcessService } from '@/store/localStore/businessProcessStore/service';
import { showLoaderAction } from '@/store/localStore/globalLoader/action';
import {
  setOtpTypeAction,
  setTaskDataToBeSubmittedAction,
  toggleOtpModalAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  getCurrentStepSelector,
  getOtpModalShownSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { OtpType } from '@/store/localStore/userIdentityStore/types';
import {
  BusinessProcessModule,
  ChallengesModule,
  CommonModule,
} from '@retail/rise-frontend-state-management';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useOTPChallengeMethods = () => {
  const dispatch = useDispatch();

  const [isChangingRecipient, setIsChangingRecipient] = useState(false);

  const taskData = useSelector(
    UserIdentityModule.selectors.getTaskDataSelector,
  );

  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  const CustomBusinessProcessModule = new BusinessProcessService(
    globalApplicationContext,
  );

  const disableLoader =
    currentOnboardingStep &&
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0;

  // OTP Challenge selectors
  const otpChallenge = useSelector(CommonModule.selectors.getOtpSelector);
  const isOTPResendLoading = useSelector(
    ChallengesModule.selectors.getIsLoadings,
  );
  const isResendOTP = useSelector(ChallengesModule.selectors.getResendOtp);
  const isOTPValidationLoading = useSelector(
    CommonModule.selectors.getValidateChallengeLoader,
  );

  const expiryPeriod = otpChallenge?.initialResponse?.expiryPeriod;

  // Task selectors
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const otpType = useSelector(UserIdentityModule.selectors.getOtpTypeSelector);
  const otpEmail: string | null = useSelector(
    UserIdentityModule.selectors.getOtpEmailSelector,
  );

  const otpPhone: string | null = useSelector(
    UserIdentityModule.selectors.getOtpPhoneSelector,
  );

  const isOtpModalShown = useSelector(getOtpModalShownSelector);

  // actions
  const submitOTPChallenge = (
    code: string,
    toggleFinalLoader?: () => void,
    successCallback?: () => void,
  ) => {
    otpChallenge?.customSubmitChallengeAnswer(
      code,
      toggleFinalLoader,
      successCallback,
      undefined,
      disableLoader,
    );
  };

  const handleCancel = () => {
    otpChallenge?.cancelChallenge?.();
  };

  useEffect(() => {
    if (isChangingRecipient) {
      dispatch(toggleOtpModalAction(!!otpChallenge));
      setIsChangingRecipient(false);
    }
  }, [otpChallenge, isChangingRecipient]);

  const resendOtp = () => {
    dispatch(
      ChallengesModule.actions.resendOtp({
        uuid: otpChallenge?.initialResponse?.uuid,
        key: otpChallenge?.initialResponse?.encryptionKey,
      }),
    );
  };

  const handleChangeEmailOrPhone = (type: OtpType, value: string) => {
    globalApplicationContext.disableOtpChallengeError = true;
    dispatch(setOtpTypeAction(type));
    dispatch(
      type === 'email'
        ? UserIdentityModule.actions.setOtpEmailAction(value)
        : UserIdentityModule.actions.setOtpPhoneAction(value),
    );
  };

  const handleChangeEmailAction = async (email: string) => {
    try {
      await CustomBusinessProcessModule.updateProcessVariables({
        processInstanceId: task?.processInstanceId,
        taskId: task?.taskId,
        variables: {
          user_identity_email: email,
          form_email: email,
        },
      });

      return true;
    } catch (error) {
      console.error('error updateProcessVariables: ', error);
      return false;
    }
  };

  const handleRecipientChange = async () => {
    globalApplicationContext.disableOtpChallengeError = true;
    setIsChangingRecipient(true);
    let isEmailChangeSuccessful = false;
    if (otpType === 'email' && otpEmail) {
      isEmailChangeSuccessful = await handleChangeEmailAction(otpEmail);
    }

    if (!isEmailChangeSuccessful && otpType === 'email') {
      return;
    }
    const newData = {
      ...taskData,
      form_mobile_number: otpType === 'phone' ? otpPhone : undefined,
    };

    dispatch(setTaskDataToBeSubmittedAction(newData));
    handleCancel();
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: newData,
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task && task?.taskId,
        },
        id: task && task?.taskId,
      }),
    );
    dispatch(showLoaderAction());
  };

  return {
    resendOtp,
    isResendOTP,
    isOTPResendLoading,
    isOTPValidationLoading,
    otpChallenge,
    submitOTPChallenge,
    handleChangeEmailOrPhone,
    otpType,
    otpEmail,
    otpPhone,
    taskData,
    handleRecipientChange,
    expiryPeriod,
    handleCancel,
    isOtpModalShown,
  };
};

export default useOTPChallengeMethods;
