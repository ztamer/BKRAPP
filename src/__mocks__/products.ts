import { htmlContent } from './text';

const props = {
  description: {
    ar: htmlContent.ar,
    en: htmlContent.en,
    fr: htmlContent.fr,
  },
  image: 'BANK_DATA/PRODUCT/WbkdWT9s1QGr1MoS.jpeg',
  offerOrder: 2,
  subCategory: {
    id: 38893,
    subCategoryName: 'credit card',
    description: { ar: 'credit card', en: 'credit card', fr: 'credit card' },
    subCategoryOrder: 1,
    category: {
      id: 38892,
      categoryName: 'Particuliers',
      categoryType: 'OFFER',
      categoryOrder: 3,
      description: {
        ar: 'Particuliers',
        en: 'Particuliers',
        fr: 'Particuliers',
      },
    },
  },
  mobileTablet: true,
  web: true,
  watch: false,
  socialMedia: false,
};
export const Products = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: [
      {
        id: 39421,
        title: {
          ar: 'Assurance voyage',
          en: 'Assurance voyage',
          fr: 'Assurance voyage',
        },
        dateFrom: 1573575343000,
        dateTo: 1594826143000,
        publishDate: 1573575343000,
        ...props,
      },
      {
        id: 39407,
        title: { ar: 'MASTER CARD', en: 'MASTER CARD', fr: 'MASTER CARD' },
        dateFrom: 1573574552000,
        dateTo: 1588258952000,
        publishDate: 1573574552000,
        ...props,
      },
      {
        id: 38896,
        title: {
          ar: 'CARD VISA ELECTRON',
          en: 'CARD VISA ELECTRON',
          fr: 'CARD VISA ELECTRON',
        },
        dateFrom: 1573239838000,
        dateTo: 1575133438000,
        publishDate: 1573239838000,
        ...props,
      },
      {
        id: 39405,
        title: { ar: 'CARTE SAFAR', en: 'CARTE SAFAR', fr: 'CARTE SAFAR' },
        dateFrom: 1573574552000,
        dateTo: 1588258952000,
        publishDate: 1573574552000,
        ...props,
      },
    ],
  },
};

export const ProductsMock = { Products };
