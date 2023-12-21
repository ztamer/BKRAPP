import { SHOW_ALERT, HIDE_ALERT } from "./constant";

export const showAlertAction = (payload: any) => ({
  type: SHOW_ALERT,
  payload,
});

export const hideAlertAction = () => ({ type: HIDE_ALERT });
