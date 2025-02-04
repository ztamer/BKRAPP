import { isIOS } from '@/helpers/utils';
import { SharedStorageKeys } from '@/localStorage';
import { getDeviceUUIDAsString } from '@/services/appInfo';
import {
  AuthModule,
  CommonModule,
  FingerPrintModule,
} from '@retail/rise-frontend-state-management';

import {
  authenticateAsync,
  cancelAuthenticate,
  hasHardwareAsync,
  isEnrolledAsync,
} from 'expo-local-authentication';
import React, { useEffect } from 'react';
import * as env from '../../env.json';
import { useMMKVString } from 'react-native-mmkv';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrentUser } from './useCurrentUser';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { ErrorMessagePayload } from '@/store/localStore/alertStore/types';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import { getLocalFingerPrintChallenge } from '@/store/localStore/authLocalStore/selectors';
import { stopLocalFingerPrintAction } from '@/store/localStore/authLocalStore/action';

const useBiometricAuth = () => {
  const [isBiometricSupported, setIsBiometricSupported] =
    React.useState<boolean>(false);
  const [isBiometricsEnrolled, setIsBiometricsEnrolled] =
    React.useState<boolean>(false);
  const [isBiometricProcessStarted, setBiometricProcessStarted] =
    React.useState(false);
  const [enrolledUser, setEnrolledUser] = useMMKVString(
    SharedStorageKeys.ENROLLED_USER,
  );

  const [enrolmentSecret, setEnrolmentSecret] = useMMKVString(
    SharedStorageKeys.ENROLLEMENET_HASH,
  );
  const dispatch = useDispatch();
  const fingerPrintChallenge =
    useSelector(CommonModule.selectors.getFingerPrintSelector) ?? undefined;

  const localFingerPrintChallenge = useSelector(getLocalFingerPrintChallenge);

  const authLoading: Pick<
    AuthModule.types.AuthState,
    'isLoading'
  >['isLoading'] = useSelector(AuthModule.selectors.getAuthLoadingSelector);

  const { user } = useCurrentUser();

  const validateEnrollSelector = useSelector(
    FingerPrintModule.selectors.getValidateEnrollSelector,
  );
  const isFingerPrintEnrollmentLoading = useSelector(
    FingerPrintModule.selectors.getIsLoadingSelector,
  );

  const triggerBiometricAuth = async () => {
    return authenticateAsync({
      promptMessage: 'Authenticate',
      disableDeviceFallback: true,
      cancelLabel: 'Cancel',
    });
  };

  const triggerCancelBiometricAuth = async () => {
    dispatch(stopLocalFingerPrintAction());
    dispatch(CommonModule.actions.stopFingerPrintAction());
    dispatch(AuthModule.actions.clearStartFingerPrintLogin());
    if (!isIOS) {
      await cancelAuthenticate();
    }
    resetFingerPrintState();
  };

  const triggerLocalAuthentication = (requestData: { username: string }) => {
    dispatch(AuthModule.actions.startFingerPrintLogin(requestData));
  };

  const clearStartLocalAuthenticationState = () => {
    dispatch(AuthModule.actions.clearStartFingerPrintLogin());
  };

  const resumeEnroll = (hash: string) => {
    const request = {
      requestId: fingerPrintChallenge?.initialResponse?.requestId,
      encryptionKey: fingerPrintChallenge?.initialResponse?.encryptionKey,
      response: {
        content: {
          modelVersion: env?.MODEL_VERSION,
          biometricSecret: hash,
        },
      },
    };
    dispatch(FingerPrintModule.actions.validateEnroll(request));
  };

  const startEnroll = () => {
    if (!enrolledUser || enrolledUser === '') {
      dispatch(FingerPrintModule.actions.startEnroll());
    } else {
      setEnrolledUser('');
    }
  };

  useEffect(() => {
    if (validateEnrollSelector?.processName === 'biometric_enroll') {
      setEnrolledUser(user?.userApp?.user?.phoneNumber);
      const data: ErrorMessagePayload = {
        type: ErrorMsgTypes.Success,
        title: 'Success',
        message: 'Finger print enrolled',
        isBottomSheet: true,
        action: () => {
          resetFingerPrintState();
        },
      };
      dispatch(showAlertAction(data));
    }
  }, [validateEnrollSelector]);

  const resetFingerPrintState = () => {
    dispatch(CommonModule.actions.stopFingerPrintAction());
    setBiometricProcessStarted(false);
    resetEnrollmentState();
  };

  useEffect(() => {
    void (async () => {
      const compatible = await hasHardwareAsync();
      if (compatible) {
        const isEnrolled = await isEnrolledAsync();
        setIsBiometricsEnrolled(isEnrolled);
      }
      setIsBiometricSupported(compatible);
    })();
  }, []);

  useEffect(() => {
    return () => {
      void (async () => {
        await triggerCancelBiometricAuth();
      })();
    };
  }, []);

  const resetEnrollmentState = () => {
    dispatch(FingerPrintModule.actions.clearStartEnroll());
    dispatch(FingerPrintModule.actions.clearValidateEnroll());
  };

  return {
    isBiometricsEnrolled,
    isBiometricSupported,
    triggerBiometricAuth,
    triggerCancelBiometricAuth,
    startEnroll,
    isFingerPrintEnrollmentLoading,
    resumeEnroll,
    fingerPrintChallenge,
    deviceMacAddress: getDeviceUUIDAsString(),
    validateEnrollSelector,
    setEnrolledUser,
    enrolledUser,
    setEnrolmentSecret,
    enrolmentSecret,
    setBiometricProcessStarted,
    isBiometricProcessStarted,
    resetEnrollmentState,
    resetFingerPrintState,
    triggerLocalAuthentication,
    clearStartLocalAuthenticationState,
    authLoading,
    localFingerPrintChallenge,
  };
};

export default useBiometricAuth;
