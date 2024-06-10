import i18next from 'i18next/index';

export const VALIFY_BASE_URL = 'https://www.valifystage.com/';
export const BUNDLE_KEY = '98b65e1fc6fd47f49f746c84408f98f7';
export const OCR_LUNCHING_PARAMS = {
  access_token: null,
  base_url: VALIFY_BASE_URL,
  bundle_key: BUNDLE_KEY,
  language: i18next.language,
  data_validation: true,
  return_data_validation_error: true,
  review_data: true,
  capture_only_mode: false,
  headers: {},
  enable_logging: true,
};
export enum OcrDocumentTypes {
  Egyptian_National_ID = 'egy_nid',
  Egyptian_Car_License = 'egy_car_license',
  Egyptian_Passport = 'passport',
}
