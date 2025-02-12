import { ErrorMsgTypes } from '@/enums/CustomToast';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { ErrorMessagePayload } from '@/store/localStore/alertStore/types';
import { getLocalFingerPrintChallenge } from '@/store/localStore/authLocalStore/selectors';
import { HmacSHA256 } from 'crypto-js';
import * as env from '../../env.json';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useBiometricAuth from './useBiometricAuth';
import { useTranslation } from 'react-i18next';
import { stopLocalFingerPrintAction } from '@/store/localStore/authLocalStore/action';

const useHandleBiometrics = () => {
  const {
    triggerBiometricAuth,
    isBiometricSupported,
    isBiometricsEnrolled,
    enrolledUser,
    triggerLocalAuthentication,
    fingerPrintChallenge,
    enrolmentSecret,
    setBiometricProcessStarted,
    isBiometricProcessStarted,
    clearStartLocalAuthenticationState,
    authLoading,
    triggerCancelBiometricAuth,
  } = useBiometricAuth();

  const { t } = useTranslation(['home', 'login']);
  const dispatch = useDispatch();

  const startLocalFingerPrint = useSelector(getLocalFingerPrintChallenge);

  const startFingerPrintLogin = () => {
    let data: ErrorMessagePayload | null = null;
    if (enrolledUser) {
      const requestData = {
        username: enrolledUser,
      };
      triggerLocalAuthentication(requestData);
    } else if (!isBiometricSupported) {
      data = {
        type: ErrorMsgTypes.Error,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.fingerprint_not_supported'),
        bottomSheetHeight: '50%',
      };
    } else if (!isBiometricsEnrolled) {
      data = {
        type: ErrorMsgTypes.Error,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.fingerprint_not_enrolled'),
        bottomSheetHeight: '50%',
      };
    } else {
      data = {
        type: ErrorMsgTypes.Info,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.user_not_enrolled'),
        bottomSheetHeight: '50%',
      };
    }

    data && dispatch(showAlertAction(data));
    dispatch(stopLocalFingerPrintAction());
  };

  useEffect(() => {
    if (startLocalFingerPrint) {
      startFingerPrintLogin();
    }
  }, [startLocalFingerPrint]);

  useEffect(() => {
    if (fingerPrintChallenge?.initialResponse) {
      void (async () => {
        await handleBiometrics();
      })();
    }
  }, [fingerPrintChallenge?.initialResponse]);

  useEffect(() => {
    if (!authLoading && isBiometricProcessStarted) {
      setBiometricProcessStarted(false);
    }
  }, [authLoading, isBiometricProcessStarted]);

  const handleBiometrics = async () => {
    const result = await triggerBiometricAuth();
    if (result?.success && enrolmentSecret) {
      setBiometricProcessStarted(true);
      const hash = HmacSHA256(
        fingerPrintChallenge.initialResponse.biometricChallengeCode as string,
        enrolmentSecret,
      ).toString();
      const requestData = {
        modelVersion: env?.MODEL_VERSION,
        hmac: hash,
      };
      fingerPrintChallenge.submitChallengeAnswer(requestData);
    } else if (!result?.success && result?.error === 'user_cancel') {
      clearStartLocalAuthenticationState();
      await triggerCancelBiometricAuth();
    }
  };
};

export default useHandleBiometrics;
