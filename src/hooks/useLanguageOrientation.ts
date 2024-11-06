import { Languages } from '@/enums/Languages';
import i18next from 'i18next';

export const useLanguageOrientation = () => {
  // Computed
  const isRTL = i18next.language === Languages.AR;

  const selectedLanguage = i18next.language;

  // Result
  return {
    isRTL,
    selectedLanguage,
  };
};
