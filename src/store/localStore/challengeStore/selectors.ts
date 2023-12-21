import { CHALLENGE_KEY_INSTORE } from "./constant";

export const getCHallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.challenge;
export const getLoaderSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.loading;
export const getshowChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.showChallenge;

export const getSqChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.sqChallenge;
export const getSqShowChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.showSqChallenge;

export const getPwdChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.pwdChallenge;
export const getPwdShowChallengeSelector = (state: any) =>
  state[CHALLENGE_KEY_INSTORE]?.pwdShowChallenge;
