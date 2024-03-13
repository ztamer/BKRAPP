import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_CURRENT_MERCHANT_PAGE,
  GET_IS_LAST_PAGE,
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_ERROR,
  GET_UNIVERSITIES_SUCCESS,
  SET_SELECTED_MERCHANT,
  SET_SELECTED_MERCHANT_TYPE,
} from './constant';

const initialState = {
  universitiesList: null,
  selectedMerchant: null,
  currentMerchantPage: null,
  merchantSelectedType: null,
  isMerchantLastPage: false,
  loading: false,
  error: null,
};

export const merchantReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_CURRENT_MERCHANT_PAGE:
        draft.currentMerchantPage = action.payload;
        break;
      case SET_SELECTED_MERCHANT:
        draft.selectedMerchant = action.payload;
        break;
      case SET_SELECTED_MERCHANT_TYPE:
        draft.merchantSelectedType = action.payload;
        break;
      case GET_IS_LAST_PAGE:
        draft.isMerchantLastPage = action.payload;
        break;
      case GET_UNIVERSITIES:
        draft.loading = true;
        break;
      case GET_UNIVERSITIES_SUCCESS:
        draft.loading = false;
        draft.universitiesList = action.payload;
        break;
      case GET_UNIVERSITIES_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
