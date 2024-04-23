export type FAQDto = {
  clazz: string;
  id: number;
  question: {
    ar: string;
    en: string;
  };
  response: {
    ar: string;
    en: string;
  };
  status: string;
  order: number;
  topic: {
    ar: string;
    en: string;
  };
  forWeb: boolean;
  forMobile: boolean;
};
