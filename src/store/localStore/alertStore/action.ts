import { SHOW_ALERT, HIDE_ALERT } from './constant';
import { ErrorMessagePayload } from './types';

export const showAlertAction = (payload: ErrorMessagePayload) => ({
  type: SHOW_ALERT,
  payload,
});

export const hideAlertAction = () => ({ type: HIDE_ALERT });
