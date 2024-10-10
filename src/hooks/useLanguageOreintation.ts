import { Languages } from '@/enums/Languages';
import i18next from 'i18next';

export const useLanguageOrientation = () => {
  const isRTL = i18next.language === Languages.AR;

  return {
    isRTL,
  };
};
