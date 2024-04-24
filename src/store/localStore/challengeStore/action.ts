import {
  SHOW_CHALLENGE,
  HIDE_CHALLENGE,
  SUBMIT_CHALLENGE,
  SUBMIT_CHALLENGE_ERROR,
  SUBMIT_CHALLENGE_SUCCESS,
  GET_CHALLENGE,
  START_BIOMETRIC_PROCESS,
  START_BIOMETRIC_PROCESS_SUCCESS,
  START_BIOMETRIC_PROCESS_ERROR,
  VALIDATE_BIOMETRIC_SUCCESS,
  VALIDATE_BIOMETRIC_PROCESS_SUCCESS,
  VALIDATE_BIOMETRIC_PROCESS_ERROR,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_ERROR,
} from './constant';

export const showChallenge = (challenge: any) => ({
  type: SHOW_CHALLENGE,
  payload: challenge,
});
export const getChallenge = () => ({
  type: GET_CHALLENGE,
});
export const sumbitCHallengeAction = (answer: string) => ({
  type: SUBMIT_CHALLENGE,
  payload: answer,
});
export const successCHSubmitAction = () => ({
  type: SUBMIT_CHALLENGE_SUCCESS,
});
export const errorCHSubmitAction = (error: any) => ({
  type: SUBMIT_CHALLENGE_ERROR,
  payload: error,
});
export const hideChallengeAction = () => ({ type: HIDE_CHALLENGE });

export const biometricEnrollStartAction = (req?: any) => ({
  type: START_BIOMETRIC_PROCESS,
  payload: req,
});

export const successBiometricEnrollStartAction = (response: any) => ({
  type: START_BIOMETRIC_PROCESS_SUCCESS,
  payload: response,
});

export const errorBiometricEnrollStartAction = (error: any) => ({
  type: START_BIOMETRIC_PROCESS_ERROR,
  payload: error,
});
export const biometricEnrollValidationAction = (req?: any) => ({
  type: VALIDATE_BIOMETRIC_SUCCESS,
  payload: req,
});

export const successBiometricEnrollValidationAction = (response: any) => ({
  type: VALIDATE_BIOMETRIC_PROCESS_SUCCESS,
  payload: response,
});

export const errorBiometricEnrollValidationAction = (error: any) => ({
  type: VALIDATE_BIOMETRIC_PROCESS_ERROR,
  payload: error,
});
export const validateBiometricAction = (req?: any) => ({
  type: VALIDATE_BIOMETRIC,
  payload: req,
});

export const successValidateBiometricAction = (response: any) => ({
  type: VALIDATE_BIOMETRIC_SUCCESS,
  payload: response,
});

export const errorValidateBiometricAction = (error: any) => ({
  type: VALIDATE_BIOMETRIC_ERROR,
  payload: error,
});
