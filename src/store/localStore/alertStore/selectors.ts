import { ALERT_KEY_INSTORE } from './constant';

export const getAlertSelector = (state: any) => state[ALERT_KEY_INSTORE]?.alert;
