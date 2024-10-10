import { Offer } from '@/types/schemas/lookups';

export const CATEGORY_LIST = [
  { key: 'a', value: 'Liverpool international School' },
  { key: 'b', value: 'Dome International School' },
  { key: 'c', value: 'British International College' },
  { key: 'd', value: 'Digital school' },
];
export interface EducationalOffer {
  id: number;
  titleEN: string;
  titleAR: string;
  descriptionEN: string;
  descriptionAR: string;
  category: 'A' | 'B' | 'C';
}
export interface Featured {
  id: number;
  descriptionEN: string;
  descriptionAR: string;
}

export const BEST_DEALS: Offer[] = [
  {
    id: 1,
    title: {
      en: 'Back to School Discount',
      ar: 'خصم عودة للمدارس',
    },
    details: {
      en: 'Enroll now and get 15% off on tuition fees for the first semester.',
      ar: 'سجل الآن واحصل على خصم 15% على رسوم الدراسة للفصل الدراسي الأول.',
    },
    dateFrom: 1728469318000,
    dateTo: 1728469318000,
    forMobileTablet: true,
    forSocialMedia: false,
    forWatch: false,
    forWeb: true,
    subCategory: {
      id: 1,
      subCategoryName: 'Education',
      subCategoryOrder: 1,
      category: {
        id: 1,
        categoryName: 'Education',
        name: {},
        categoryType: 'LOAN',
        categoryOrder: 1,
        subCategories: [],
      },
    },
    offerOrder: 1,
  },
  {
    id: 2,
    title: {
      en: 'University Scholarship Program',
      ar: 'برنامج منح دراسية جامعية',
    },
    details: {
      en: 'Apply for our scholarship program and get financial aid for your university studies.',
      ar: 'قدّم لبرنامج المنح الدراسية لدينا واحصل على مساعدة مالية لدراستك الجامعية.',
    },
    dateFrom: 1728469318000,
    dateTo: 1728469318000,
    forMobileTablet: true,
    forSocialMedia: false,
    forWatch: false,
    forWeb: true,
    subCategory: {
      id: 1,
      subCategoryName: 'Education',
      subCategoryOrder: 1,
      category: {
        id: 1,
        categoryName: 'Education',
        name: {},
        categoryType: 'LOAN',
        categoryOrder: 1,
        subCategories: [],
      },
    },
    offerOrder: 1,
  },
  {
    id: 4,
    title: {
      en: 'Nursery Open House Discount',
      ar: 'خصم في يوم مفتوح للحضانة',
    },
    details: {
      en: 'Visit our nursery during the open house event and get 10% off on registration fees.',
      ar: 'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
    },
    dateFrom: 1728469318000,
    dateTo: 1728469318000,
    forMobileTablet: true,
    forSocialMedia: false,
    forWatch: false,
    forWeb: true,
    subCategory: {
      id: 1,
      subCategoryName: 'Education',
      subCategoryOrder: 1,
      category: {
        id: 1,
        categoryName: 'Education',
        name: {},
        categoryType: 'LOAN',
        categoryOrder: 1,
        subCategories: [],
      },
    },
    offerOrder: 1,
  },
  {
    id: 5,
    title: {
      en: 'Nursery Open House Discount',
      ar: 'خصم في يوم مفتوح للحضانة',
    },
    details: {
      en: 'Visit our nursery during the open house event and get 10% off on registration fees.',
      ar: 'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
    },
    dateFrom: 1728469318000,
    dateTo: 1728469318000,
    forMobileTablet: true,
    forSocialMedia: false,
    forWatch: false,
    forWeb: true,
    subCategory: {
      id: 1,
      subCategoryName: 'Education',
      subCategoryOrder: 1,
      category: {
        id: 1,
        categoryName: 'Education',
        name: {},
        categoryType: 'LOAN',
        categoryOrder: 1,
        subCategories: [],
      },
    },
    offerOrder: 1,
  },
  {
    id: 6,
    title: {
      en: 'Nursery Open House Discount',
      ar: 'خصم في يوم مفتوح للحضانة',
    },
    details: {
      en: 'Visit our nursery during the open house event and get 10% off on registration fees.',
      ar: 'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
    },
    dateFrom: 1728469318000,
    dateTo: 1728469318000,
    forMobileTablet: true,
    forSocialMedia: false,
    forWatch: false,
    forWeb: true,
    subCategory: {
      id: 1,
      subCategoryName: 'Education',
      subCategoryOrder: 1,
      category: {
        id: 1,
        categoryName: 'Education',
        name: {},
        categoryType: 'LOAN',
        categoryOrder: 1,
        subCategories: [],
      },
    },
    offerOrder: 1,
  },
];

export const FEATURED: Featured[] = [
  {
    id: 1,
    descriptionEN:
      'Enroll now and get 15% off on tuition fees for the first semester.',
    descriptionAR:
      'سجل الآن واحصل على خصم 15% على رسوم الدراسة للفصل الدراسي الأول.',
  },
  {
    id: 2,
    descriptionEN:
      'Apply for our scholarship program and get financial aid for your university studies.',
    descriptionAR:
      'قدّم لبرنامج المنح الدراسية لدينا واحصل على مساعدة مالية لدراستك الجامعية.',
  },
  {
    id: 3,
    descriptionEN:
      'Register your child now and receive a free month of tuition.',
    descriptionAR: 'سجل طفلك الآن واحصل على شهر دراسي مجاني.',
  },
  {
    id: 4,
    descriptionEN:
      'Visit our nursery during the open house event and get 10% off on registration fees.',
    descriptionAR:
      'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
  },
];
