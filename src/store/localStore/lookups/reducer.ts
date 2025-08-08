import produce from 'immer';
import { AnyAction } from 'redux';

import {
  GET_GOVERNORATE_LIST,
  GET_GOVERNORATE_LIST_SUCCESS,
  GET_GOVERNORATE_LIST_ERROR,
  GET_OFFERS_LIST,
  GET_OFFERS_LIST_SUCCESS,
  GET_OFFERS_LIST_ERROR,
  GET_BRANCHES_LIST,
  GET_BRANCHES_LIST_SUCCESS,
  GET_BRANCHES_LIST_ERROR,
  GET_LOOKUP,
  GET_LOOKUP_SUCCESS,
  GET_LOOKUP_ERROR,
  GET_FILTERED_CITIES_LIST,
  GET_FILTERED_CITIES_LIST_SUCCESS,
  GET_FILTERED_CITIES_LIST_ERROR,
} from './constant';

const initialState = {
  defaultLookup: null,
  gervornateList: null,
  filteredGovList: null,
  offers: null,
  branches: null,
  loading: false,
  error: null,
};

export const lookupReducer = produce(
  // eslint-disable-next-line @typescript-eslint/default-param-last
  (safeDraft = initialState, action: AnyAction) => {
    const draft = safeDraft;
    switch (action.type) {
      case GET_LOOKUP:
        draft.loading = true;
        break;
      case GET_LOOKUP_SUCCESS:
        draft.defaultLookup = action.payload;
        draft.loading = false;
        break;
      case GET_LOOKUP_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_GOVERNORATE_LIST:
        draft.loading = true;
        break;
      case GET_GOVERNORATE_LIST_SUCCESS:
        draft.gervornateList = action.payload;
        draft.loading = false;
        break;
      case GET_GOVERNORATE_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_OFFERS_LIST:
        draft.loading = true;
        break;
      case GET_OFFERS_LIST_SUCCESS:
        draft.offers = action.payload;
        draft.loading = false;
        break;

      case GET_OFFERS_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_BRANCHES_LIST:
        draft.loading = true;
        break;
      case GET_BRANCHES_LIST_SUCCESS:
        draft.branches = action.payload;
        draft.loading = false;
        break;
      case GET_BRANCHES_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      case GET_FILTERED_CITIES_LIST:
        draft.loading = true;
        break;
      case GET_FILTERED_CITIES_LIST_SUCCESS:
        draft.filteredGovList = action.payload;
        draft.loading = false;
        break;
      case GET_FILTERED_CITIES_LIST_ERROR:
        draft.loading = false;
        draft.error = action.payload;
        break;

      default:
        return safeDraft;
    }
    return draft;
  },
);
