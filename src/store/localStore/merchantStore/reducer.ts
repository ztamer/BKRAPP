import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_CURRENT_MERCHANT_PAGE,
  GET_IS_LAST_PAGE,
  GET_MERCHANT_BRANCH_DETAILS,
  GET_MERCHANT_BRANCH_DETAILS_ERROR,
  GET_MERCHANT_BRANCH_DETAILS_SUCCESS,
  GET_MERCHANT_CATEGORIES,
  GET_MERCHANT_CATEGORIES_ERROR,
  GET_MERCHANT_CATEGORIES_SUCCESS,
  GET_MERCHANT_CURRICULUM,
  GET_MERCHANT_CURRICULUM_ERROR,
  GET_MERCHANT_CURRICULUM_SUCCESS,
  GET_UNIVERSITIES,
  GET_UNIVERSITIES_ERROR,
  GET_UNIVERSITIES_SUCCESS,
  RESET_UNIVERSITIES,
  SET_SELECTED_MERCHANT,
  SET_SELECTED_MERCHANT_TYPE,
  GET_FEATURED,
  GET_FEATURED_SUCCESS,
  GET_FEATURED_ERROR,
  CLEAR_MERCHANT_DETAILS,
  GET_MERCHANT_LOCATIONS,
  GET_MERCHANT_LOCATIONS_SUCCESS,
  GET_MERCHANT_LOCATIONS_ERROR,
} from './constant';

const initialState = {
  universitiesList: [],
  selectedMerchant: null,
  merchantCategories: null,
  merchantCurriculum: null,
  currentMerchantPage: 1,
  merchantSelectedType: null,
  isMerchantLastPage: false,
  branchs: null,
  loading: false,
  error: null,
  features: null,
  merchantLocations: null,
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
      case RESET_UNIVERSITIES:
        draft.universitiesList = [];
        break;

      case GET_FEATURED:
        draft.loading = true;
        break;
      case GET_FEATURED_SUCCESS:
        draft.loading = false;
        draft.features = action.payload;
        break;
      case GET_FEATURED_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_MERCHANT_CATEGORIES:
        draft.loading = true;
        break;
      case GET_MERCHANT_CATEGORIES_SUCCESS:
        draft.loading = false;
        draft.merchantCategories = action.payload;
        break;
      case GET_MERCHANT_CATEGORIES_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_MERCHANT_CURRICULUM:
        draft.loading = true;
        break;
      case GET_MERCHANT_CURRICULUM_SUCCESS:
        draft.loading = false;
        draft.merchantCurriculum = action.payload;
        break;
      case GET_MERCHANT_CURRICULUM_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_MERCHANT_BRANCH_DETAILS:
        draft.loading = true;
        break;
      case GET_MERCHANT_BRANCH_DETAILS_SUCCESS:
        draft.loading = false;
        draft.branchs = action.payload;
        break;
      case GET_MERCHANT_BRANCH_DETAILS_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;
      case CLEAR_MERCHANT_DETAILS:
        draft.branchs = null;
        break;
      case GET_MERCHANT_LOCATIONS:
          draft.loading = true;
          break;
      case GET_MERCHANT_LOCATIONS_SUCCESS:
          draft.loading = false;
          draft.merchantLocations = action.payload;
          break;
      case GET_MERCHANT_LOCATIONS_ERROR:
          draft.loading = false;
          draft.error = action.payload;
          break;
      default:
        return safeDraft;
    }
    return draft;
  },
);
