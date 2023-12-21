import {
  SHOW_CHALLENGE,
  HIDE_CHALLENGE,
  SUBMIT_CHALLENGE,
  SUBMIT_CHALLENGE_ERROR,
  SUBMIT_CHALLENGE_SUCCESS,
  GET_CHALLENGE,
  SHOW_SQCHALLENGE,
  GET_SQCHALLENGE,
  SUBMIT_SQCHALLENGE,
  SUBMIT_SQCHALLENGE_SUCCESS,
  SUBMIT_SQCHALLENGE_ERROR,
  HIDE_SQCHALLENGE,
  SHOW_CHECKPWDCHALLENGE,
  GET_CHECKPWDCHALLENGE,
  SUBMIT_CHECKPWDCHALLENGE,
  SUBMIT_CHECKPWDCHALLENGE_SUCCESS,
  SUBMIT_CHECKPWDCHALLENGE_ERROR,
  HIDE_CHECKPWDCHALLENGE,
} from "./constant";

export const showChallenge = (challenge: any) => ({
  type: SHOW_CHALLENGE,
  payload: challenge,
});
export const showSqChallenge = (sqChallenge: any) => ({
  type: SHOW_SQCHALLENGE,
  payload: sqChallenge,
});

export const showCheckPwdChallenge = (pwdChallenge: any) => ({
  type: SHOW_CHECKPWDCHALLENGE,
  payload: pwdChallenge,
});
export const getChallenge = () => ({
  type: GET_CHALLENGE,
});

export const getSqChallenge = () => ({
  type: GET_SQCHALLENGE,
});

export const getCheckPwdChallenge = () => ({
  type: GET_CHECKPWDCHALLENGE,
});

export const sumbitCHallengeAction = (answer: string) => ({
  type: SUBMIT_CHALLENGE,
  payload: answer,
});

export const sumbitSqChallengeAction = (sqAnswer: any) => ({
  type: SUBMIT_SQCHALLENGE,
  payload: sqAnswer,
});

export const sumbitCheckPwdChallengeAction = (pwdAnswer: any) => ({
  type: SUBMIT_CHECKPWDCHALLENGE,
  payload: pwdAnswer,
});

export const successCHSubmitAction = () => ({
  type: SUBMIT_CHALLENGE_SUCCESS,
});

export const successSqChSubmitAction = () => ({
  type: SUBMIT_SQCHALLENGE_SUCCESS,
});

export const successCheckPwdChSubmitAction = () => ({
  type: SUBMIT_CHECKPWDCHALLENGE_SUCCESS,
});

export const errorCHSubmitAction = (error: any) => ({
  type: SUBMIT_CHALLENGE_ERROR,
  payload: error,
});

export const errorSqChSubmitAction = (error: any) => ({
  type: SUBMIT_SQCHALLENGE_ERROR,
  payload: error,
});
export const errorChCheckPwdSubmitAction = (error: any) => ({
  type: SUBMIT_CHECKPWDCHALLENGE_ERROR,
  payload: error,
});
export const hideChallengeAction = () => ({ type: HIDE_CHALLENGE });
export const hideSqChallengeAction = () => ({ type: HIDE_SQCHALLENGE });
export const hideCheckPwdChallengeAction = () => ({
  type: HIDE_CHECKPWDCHALLENGE,
});
