import {
  ADD_FEEDBACK,
  ADD_FEEDBACK_ERROR,
  ADD_FEEDBACK_SUCCESS,
  REST_FEEDBACK,
} from './constant';

export const addFeedbackAction = (req?: any) => ({
  type: ADD_FEEDBACK,
  payload: req,
});

export const addFeedbackSuccess = () => ({
  type: ADD_FEEDBACK_SUCCESS,
});

export const addFeedbackErrorAction = (response: any) => ({
  type: ADD_FEEDBACK_ERROR,
  payload: response,
});

export const resetFeedbackAction = () => ({
  type: REST_FEEDBACK,
});
