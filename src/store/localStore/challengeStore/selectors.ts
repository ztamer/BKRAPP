import { CHALLENGE_KEY_IN_STORE } from './constant';

export const getChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_IN_STORE]?.challenge;
export const getLoaderSelector = (state: any) =>
  state[CHALLENGE_KEY_IN_STORE]?.loading;
export const getShowChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_IN_STORE]?.showChallenge;
export const getBiometricSecretSelector = (state: any) => {
  return state[CHALLENGE_KEY_IN_STORE]?.biometricDetails;
};
