import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';
import * as en from './en';
import * as ar from './ar';

type TupleUnion<U extends string, R extends unknown[] = []> = {
  [S in U]: Exclude<U, S> extends never
    ? [...R, S]
    : TupleUnion<Exclude<U, S>, [...R, S]>;
}[U];

const ns = Object.keys(en) as TupleUnion<keyof typeof en>;

export const defaultNS = ns[0];
const storedLanguage = sharedLocalStorage.getString(SharedStorageKeys.Lang);
const initialLanguage = storedLanguage || 'en'; // Default to 'en' if no language is stored
void i18n.use(initReactI18next).init({
  ns,
  defaultNS,
  resources: {
    en,
    ar,
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // not needed for react as it escapes by default
  },
  compatibilityJSON: 'v3',
});

export default i18n;
