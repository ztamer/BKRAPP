import { ALERT_KEY_INSTORE } from './constant';

export const getShowAlertSelector = (state: any) =>
  state[ALERT_KEY_INSTORE]?.showAlert;
export const getAlertSelector = (state: any) => state[ALERT_KEY_INSTORE]?.alert;
export const getCallBackFunction = (state: any) =>
  state[ALERT_KEY_INSTORE]?.onConfirm;
