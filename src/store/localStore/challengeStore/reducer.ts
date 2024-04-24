import produce from 'immer';
import { AnyAction } from 'redux';
import {
  HIDE_CHALLENGE,
  SHOW_CHALLENGE,
  START_BIOMETRIC_PROCESS,
  START_BIOMETRIC_PROCESS_ERROR,
  START_BIOMETRIC_PROCESS_SUCCESS,
  SUBMIT_CHALLENGE,
  SUBMIT_CHALLENGE_ERROR,
  VALIDATE_BIOMETRIC,
  VALIDATE_BIOMETRIC_ERROR,
  VALIDATE_BIOMETRIC_PROCESS,
  VALIDATE_BIOMETRIC_PROCESS_ERROR,
  VALIDATE_BIOMETRIC_PROCESS_SUCCESS,
  VALIDATE_BIOMETRIC_SUCCESS,
} from './constant';

const initialState = {
  challenge: null,
  showChallenge: false,
  answer: null,
  loading: false,
  error: null,
  biometricDetails: null,
};

export const challengeReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case SHOW_CHALLENGE:
        draft.challenge = action.payload;
        draft.showChallenge = true;
        break;
      case HIDE_CHALLENGE:
        draft.answer = null;
        draft.challenge = null;
        draft.showChallenge = false;
        draft.loading = false;
        break;
      case SUBMIT_CHALLENGE:
        draft.loading = true;
        draft.answer = action.payload;
        break;
      case SUBMIT_CHALLENGE_ERROR:
        draft.loading = true;
        break;
      case VALIDATE_BIOMETRIC:
        draft.loading = true;
        break;
      case VALIDATE_BIOMETRIC_SUCCESS:
        draft.loading = false;
        draft.biometricDetails = action.payload;
        break;
      case VALIDATE_BIOMETRIC_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case START_BIOMETRIC_PROCESS:
        draft.loading = true;
        break;
      case START_BIOMETRIC_PROCESS_SUCCESS:
        draft.loading = false;
        draft.biometricSecret = action.payload;
        break;
      case START_BIOMETRIC_PROCESS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case VALIDATE_BIOMETRIC_PROCESS:
        draft.loading = true;
        break;
      case VALIDATE_BIOMETRIC_PROCESS_SUCCESS:
        draft.loading = false;
        break;
      case VALIDATE_BIOMETRIC_PROCESS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
