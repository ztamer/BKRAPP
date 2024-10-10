import { Languages } from '@/enums/Languages';
import i18next from 'i18next';

export const useLanguageOrientation = () => {
  // Computed
  const isRTL = i18next.language === Languages.AR;

  // Result
  return {
    isRTL,
  };
};
