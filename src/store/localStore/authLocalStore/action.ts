import {
  CLEAR_LOCAL_FINGER_PRINT_CHALLENGE,
  CLEAR_RESET_PASSWORD,
  CLEAR_RESUME_PASSWORD_RESET,
  RESET_PASSWORD_ERROR,
  RESET_PASSWORD_REQUEST,
  RESET_PASSWORD_SUCCESS,
  RESUME_PASSWORD_RESET_ERROR,
  RESUME_PASSWORD_RESET_REQUEST,
  RESUME_PASSWORD_RESET_SUCCESS,
  START_LOCAL_FINGER_PRINT_CHALLENGE,
  STOP_LOCAL_FINGER_PRINT_CHALLENGE,
} from './constant';
import { ResetPasswordPayload, ResumeResetPassPayload } from './types';

export const startResetPasswordAction = (req: ResetPasswordPayload) => ({
  type: RESET_PASSWORD_REQUEST,
  payload: req,
});

export const resetPasswordSuccess = (data: any) => ({
  type: RESET_PASSWORD_SUCCESS,
  payload: data,
});

export const resetPasswordError = (error: any) => ({
  type: RESET_PASSWORD_ERROR,
  payload: error,
});

export const resumeResetPasswordAction = (req: ResumeResetPassPayload) => ({
  type: RESUME_PASSWORD_RESET_REQUEST,
  payload: req,
});

export const resumeResetPasswordSuccess = (data: any) => ({
  type: RESUME_PASSWORD_RESET_SUCCESS,
  payload: data,
});

export const resumeResetPasswordError = (error: any) => ({
  type: RESUME_PASSWORD_RESET_ERROR,
  payload: error,
});

export const clearResetPasswordAction = () => ({
  type: CLEAR_RESET_PASSWORD,
});

export const clearResumeResetPasswordAction = () => ({
  type: CLEAR_RESUME_PASSWORD_RESET,
});

export const startLocalFingerPrintAction = () => ({
  type: START_LOCAL_FINGER_PRINT_CHALLENGE,
});

export const stopLocalFingerPrintAction = () => ({
  type: STOP_LOCAL_FINGER_PRINT_CHALLENGE,
});

export const clearLocalFingerPrintAction = () => ({
  type: CLEAR_LOCAL_FINGER_PRINT_CHALLENGE,
});
