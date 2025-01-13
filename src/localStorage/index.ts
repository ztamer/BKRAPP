export { default as sharedLocalStorage } from './customMMKVStorage';

export enum SharedStorageKeys {
  TOKEN = 'token',
  Lang = 'lang',
  CAPTCHA_TOKEN = 'recaptcha_token',
  ENROLLED_USER = 'enrolled_user',
  ENROLLEMENET_HASH = 'enrollment_hash',
}
