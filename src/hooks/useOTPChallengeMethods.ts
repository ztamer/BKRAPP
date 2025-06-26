import { OnboardingForms, Workflows } from '@/enums/Workflows';
import globalApplicationContext from '@/store/globalApplicationContext';
import { UserIdentityModule } from '@/store/localStore';
import {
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
  const [changeEmailOrPhone, setChangeEmailOrPhone] = useState(false);

  const taskData = useSelector(
    UserIdentityModule.selectors.getTaskDataSelector,
  );

  const currentOnboardingStep = useSelector(getCurrentStepSelector);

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
  const isChangeRecipientDisabled = useSelector(
    UserIdentityModule.selectors.getDisableChangeRecipientSelector,
  );

  const expiryPeriod = otpChallenge?.initialResponse?.expiryPeriod;

  // Task selectors
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const otpType: OtpType = otpChallenge?.initialResponse?.targetChannel;
  const recipient: string = otpChallenge?.initialResponse?.recipient;

  const isOtpModalShown = useSelector(getOtpModalShownSelector);

  // actions
  const submitOTPChallenge = (
    code: string,
    toggleFinalLoader?: () => void,
    successCallback?: () => void,
    errorCallback?: () => void,
  ) => {
    otpChallenge?.customSubmitChallengeAnswer(
      code,
      toggleFinalLoader,
      () => successCallback && successCallback(),
      (error: any) => {
        if (
          error?.response?.data &&
          'remainingAttempts' in error.response.data
        ) {
          const newOtpChallenge = Object.create(otpChallenge as object);
          newOtpChallenge.initialResponse = {
            ...otpChallenge.initialResponse,
            remainingAttempts: error?.response?.data?.remainingAttempts,
          };

          dispatch(
            CommonModule.actions.commonStartOtpChallengeAction(newOtpChallenge),
          );

          errorCallback && errorCallback();
        }
      },
      disableLoader,
    );
  };

  const handleCancel = () => {
    otpChallenge?.cancelChallenge?.();
  };

  // This method is used to handle the change recipient action
  // It will cancel the current OTP challenge and return to the onboarding step
  // where the user can change their email or phone number
  // In case of Applicant Details step, it will go back to the customer additional details step
  // and allow the user to change their email from there
  const handleCancelChange = () => {
    otpChallenge?.cancelChallenge?.();

    if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {
              back: 'true',
            },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId: task && task?.taskId,
          },
          id: task && task?.taskId,
        }),
      );
    }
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

  const handleChangeEmailOrPhone = () => {
    setChangeEmailOrPhone(prev => !prev);
  };

  useEffect(() => {
    globalApplicationContext.disableOtpChallengeError = true;
  }, [changeEmailOrPhone, globalApplicationContext]);

  // const handleChangeEmailAction = async (email: string) => {
  //   try {
  //     await CustomBusinessProcessModule.updateProcessVariables({
  //       processInstanceId: task?.processInstanceId,
  //       taskId: task?.taskId,
  //       variables: {
  //         user_identity_email: email,
  //         form_email: email,
  //       },
  //     });

  //     return true;
  //   } catch (error) {
  //     console.error('error updateProcessVariables: ', error);
  //     return false;
  //   }
  // };

  const handleRecipientChange = ({
    email,
    phoneNumber,
    cb,
  }: {
    email?: string;
    phoneNumber?: string;
    cb?: () => void;
  }) => {
    handleChangeEmailOrPhone();
    setIsChangingRecipient(true);
    const newData = {
      ...taskData,
      form_mobile_number: phoneNumber ?? taskData?.form_mobile_number,
      form_email: email ?? taskData?.form_email,
      user_identity_email: email ?? taskData.form_email,
      user_identity_phone_number: phoneNumber ?? taskData.form_mobile_number,
    };

    dispatch(setTaskDataToBeSubmittedAction(newData));
    // handleCancel();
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
    cb && cb();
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
    recipient,
    taskData,
    handleRecipientChange,
    expiryPeriod,
    handleCancel,
    isOtpModalShown,
    isChangeRecipientDisabled,
    handleCancelChange,
  };
};

export default useOTPChallengeMethods;
