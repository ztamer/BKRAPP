import { FACEMATCH_PARAMS, OCR_LAUNCHING_PARAMS } from '@/config/valifyConfig';
import { AlertModule, UserIdentityModule } from '@/store/localStore';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { ErrorMsgTypes } from '@/store/localStore/alertStore/types';
import {
  errorGetScanDataAction,
  successGetScanDataAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  getValifyConfigSelector,
  getValifyTokenSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { ValifyConfigResponse } from '@/store/localStore/userIdentityStore/types';
import { LivenessRootResponse } from '@/types/valify/valifyLivenessResponseType';
import { OCRResponseRoot } from '@/types/valify/valifyResponseType';
import { LoggerService } from '@platform/rise-frontend-core';
import { startLiveness } from '@valifysolutions/react-native-vidvliveness';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import { useDispatch, useSelector } from 'react-redux';
import { useLanguageOrientation } from '../useLanguageOrientation';
import { useTranslation } from 'react-i18next';
import * as env from '../../../env.json';

export const useValifyOCR = (cb: () => void) => {
  const dispatch = useDispatch();
  const [authToken, setAuthToken] = useState<string | undefined>();
  const { t } = useTranslation('scanner');

  const { selectedLanguage } = useLanguageOrientation();

  // Params
  const token = useSelector(getValifyTokenSelector);
  const valifyConfig: ValifyConfigResponse = useSelector(
    getValifyConfigSelector,
  );

  // Camera Permission
  const requestCameraPermission = async () => {
    try {
      const cameraPermissionStatus = await check(
        Platform.OS === 'android'
          ? PERMISSIONS.ANDROID.CAMERA
          : PERMISSIONS.IOS.CAMERA,
      );
      if (cameraPermissionStatus === RESULTS.GRANTED) {
        LoggerService.log('Camera permission already granted');
      } else if (cameraPermissionStatus === RESULTS.DENIED) {
        const requestResult = await request(
          Platform.OS === 'android'
            ? PERMISSIONS.ANDROID.CAMERA
            : PERMISSIONS.IOS.CAMERA,
        );
        if (requestResult === RESULTS.GRANTED) {
          LoggerService.log('Camera permission granted after request');
        } else {
          LoggerService.log('Camera permission denied after request');
        }
      } else {
        LoggerService.log('Camera permission status:', cameraPermissionStatus);
      }
    } catch (error) {
      console.error('Error requesting camera permission:', error);
    }
  };

  // Effects
  useEffect(() => {
    dispatch(UserIdentityModule.actions.getValifyConfigAction());
    if (token) {
      setAuthToken(token as string);
    } else {
      dispatch(UserIdentityModule.actions.getValifyTokenAction());
    }
  }, [token]);

  // ERROR handling
  const handleLivenessErrors = ({
    errorCode,
    errorMessage,
  }: {
    errorCode: any;
    errorMessage: any;
  }) => {
    switch (errorCode) {
      case 5002:
      case 5039:
        console.error('message ', errorMessage);
        dispatch(UserIdentityModule.actions.getValifyTokenAction());
        break;
      case 7001:
        console.error('NO INTERNET ', errorMessage);
        setTimeout(() => {
          dispatch(UserIdentityModule.actions.getValifyTokenAction());
        }, 2000);
        break;
      case 7004:
        console.error('errorMessage ', errorMessage);
        dispatch(UserIdentityModule.actions.getValifyTokenAction());

        break;
      case 7005:
        console.error('errorMessage ', errorMessage);
        dispatch(UserIdentityModule.actions.getValifyTokenAction(true));
        break;
      case 7201:
        console.error('Face Does not match', errorMessage);
        dispatch(
          showAlertAction({
            type: ErrorMsgTypes.Error,
            message: 'Face does not match the NID picture',
            isBottomSheet: true,
            duration: 3000,
          }),
        );
        break;

      default:
        console.error('UNKOWEN OCR ERROR ', errorMessage);
        break;
    }
  };

  const handleOCRErrors = ({
    code,
    message,
  }: {
    code: number;
    message: string;
  }) => {
    switch (code) {
      case 5002:
      case 5039:
      case 7004:
        console.error('message ', message);
        dispatch(UserIdentityModule.actions.getValifyTokenAction());
        break;
      case 7001:
        console.error('NO INTERNET ', message);
        setTimeout(() => {
          dispatch(UserIdentityModule.actions.getValifyTokenAction());
        }, 2000);
        break;
      case 7005:
      case 5027:
        console.error('message ', message);
        dispatch(UserIdentityModule.actions.getValifyTokenAction(true));
        break;
      case 7103:
        console.error('no valify session ', message);
        dispatch(UserIdentityModule.actions.getValifyTokenAction(true));
        break;
      default:
        dispatch(UserIdentityModule.actions.getValifyTokenAction(true));
        console.error('UNKOWEN OCR ERROR ', message);
        break;
    }
    throw new Error(`code: ${code}, message: ${message}`);
  };

  const handleFaceMatchingAction = async (response: OCRResponseRoot) => {
    if (valifyConfig) {
      await startLiveness({
        ...FACEMATCH_PARAMS,
        language: selectedLanguage,
        base_url: valifyConfig.baseUrl,
        bundle_key: valifyConfig.bundleKey,
        access_token: authToken,
        facematch_ocr_transactionId:
          response.nameValuePairs.ocrResult?.ocrResult.transactionIdFront,
      })
        .then((faceMatchResponse: string) => {
          const parsedFaceMatchResponse: LivenessRootResponse =
            JSON.parse(faceMatchResponse);
          const faceMatchValidityTest =
            parsedFaceMatchResponse &&
            parsedFaceMatchResponse?.nameValuePairs &&
            parsedFaceMatchResponse?.nameValuePairs?.state === 'SUCCESS';
          if (faceMatchValidityTest) {
            dispatch(successGetScanDataAction(response));
            // Add a loader here

            cb?.();
          }
          const { errorCode, errorMessage } =
            parsedFaceMatchResponse.nameValuePairs;
          handleLivenessErrors({
            errorCode,
            errorMessage,
          });
        })
        .catch(e => {
          console.error('ERROR LIVENESS', e);
        });
    }
  };

  const handleStartOCR = async () => {
    await requestCameraPermission();

    if (valifyConfig) {
      startOCR({
        ...OCR_LAUNCHING_PARAMS,
        language: selectedLanguage,
        base_url: valifyConfig.baseUrl,
        bundle_key: valifyConfig.bundleKey,
        access_token: authToken,
      })
        .then((ocrResponse: string) => {
          const response: OCRResponseRoot = JSON.parse(ocrResponse);

          const valifyValidityTest =
            response &&
            response?.nameValuePairs &&
            response?.nameValuePairs?.state === 'SUCCESS';

          if (valifyValidityTest) {
            const { nationalIdBack, nationalIdFront } =
              response.nameValuePairs.ocrResult.captures;

            if (!nationalIdBack || !nationalIdFront) {
              console.error(
                'Invalid OCR captures:',
                response.nameValuePairs.ocrResult.captures,
              );
            }

            const frontValidity =
              response?.nameValuePairs?.ocrResult?.ocrResult
                ?.documentVerificationPlus?.front_data_validity;
            const backValidity =
              response?.nameValuePairs?.ocrResult?.ocrResult
                ?.documentVerificationPlus?.back_data_validity;

            if (!(frontValidity && backValidity)) {
              console.error(
                'Validation failed: Front or Back NID data is invalid.',
              );
              dispatch(
                AlertModule.actions.showAlertAction({
                  type: ErrorMsgTypes.Error,
                  message: t('ocr_errors.unmatch'),
                  isBottomSheet: true,
                  duration: 3000,
                }),
              );
              return;
            }

            if (
              response.nameValuePairs.ocrResult?.ocrResult?.transactionIdFront
            ) {
              if (env.ENABLE_FACE_MATCH) {
                const delay = Platform.OS === 'ios' ? 400 : 0;
                setTimeout(() => {
                  handleFaceMatchingAction(response);
                }, delay);
              }
              dispatch(successGetScanDataAction(response));
              cb?.();
            }
          } else {
            console.error('invalid ocr response ', response);
            dispatch(errorGetScanDataAction(response));
            const { code, message } =
              response.nameValuePairs?.errors?.[0] ?? {};

            if (response.nameValuePairs.state !== 'EXIT') {
              handleOCRErrors({
                code,
                message,
              });
            }
          }
        })
        .catch(error => {
          console.error('OCR ERROR', error);
          dispatch(
            AlertModule.actions.showAlertAction({
              type: ErrorMsgTypes.Error,
              message: t('ocr_errors.generic'),
            }),
          );
        });
    }
  };
  return {
    launchOCR: handleStartOCR,
  };
};
