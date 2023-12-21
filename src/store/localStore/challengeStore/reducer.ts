import produce from 'immer';
import { AnyAction } from 'redux';
import {
  HIDE_CHALLENGE,
  HIDE_CHECKPWDCHALLENGE,
  HIDE_SQCHALLENGE,
  SHOW_CHALLENGE,
  SHOW_CHECKPWDCHALLENGE,
  SHOW_SQCHALLENGE,
  SUBMIT_CHALLENGE,
  SUBMIT_CHALLENGE_ERROR,
  SUBMIT_CHECKPWDCHALLENGE,
  SUBMIT_CHECKPWDCHALLENGE_ERROR,
  SUBMIT_SQCHALLENGE,
  SUBMIT_SQCHALLENGE_ERROR,
} from './constant';

const initialState = {
  challenge: null,
  showChallenge: false,
  answer: null,
  loading: false,
  error: null,
  sqChallenge: null,
  showSqChallenge: false,
  sqAnswer: null,
  sqLoading: false,
  sqError: null,
  pwdChallenge: null,
  pwdShowChallenge: false,
  pwdAnswer: null,
  pwdLoading: false,
  pwdError: null,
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
      case SHOW_SQCHALLENGE:
        draft.sqChallenge = action.payload;
        draft.showSqChallenge = true;
        break;
      case SHOW_CHECKPWDCHALLENGE:
        draft.pwdChallenge = action.payload;
        draft.pwdShowChallenge = true;
        break;

      case HIDE_CHALLENGE:
        draft.answer = null;
        draft.challenge = null;
        draft.showChallenge = false;
        draft.loading = false;
        break;
      case HIDE_SQCHALLENGE:
        draft.sqAnswer = null;
        draft.sqChallenge = null;
        draft.showSqChallenge = false;
        draft.sqLoading = false;
        break;

      case HIDE_CHECKPWDCHALLENGE:
        draft.pwdAnswer = null;
        draft.pwdChallenge = null;
        draft.pwdShowChallenge = false;
        draft.pwdLoading = false;
        break;

      case SUBMIT_CHALLENGE:
        draft.loading = true;
        draft.answer = action.payload;
        break;
      case SUBMIT_SQCHALLENGE:
        draft.sqLoading = true;
        draft.sqAnswer = action.payload;
        break;

      case SUBMIT_CHECKPWDCHALLENGE:
        draft.pwdLoading = true;
        draft.pwdAnswer = action.payload;
        break;

      case SUBMIT_CHALLENGE_ERROR:
        draft.loading = true;
        break;
      case SUBMIT_SQCHALLENGE_ERROR:
        draft.sqLoading = true;
        break;
      case SUBMIT_CHECKPWDCHALLENGE_ERROR:
        draft.pwdLoading = true;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
