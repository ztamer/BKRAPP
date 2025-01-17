export interface IGovernorate {
  type: string;
  id: number;
  key: string;
  lookupId: number;
  valueType: string;
  order: number;
  payload: string;
  value: string;
  children: any[];
}

export type Offers = Array<Offer>;

export type Offer = {
  clazz?: string;
  id?: number;
  title: {
    ar: string;
    en: string;
  };
  dateFrom: number;
  dateTo: number;
  details: {
    ar: string;
    en: string;
  };
  imageId?: string;
  forMobileTablet: boolean;
  forWeb: boolean;
  forWatch: boolean;
  forSocialMedia: boolean;
  offerOrder: number;
  subCategory: {
    id: number;
    subCategoryName: string;
    subCategoryOrder: number;
    category: {
      id: number;
      categoryName: string;
      name: Record<string, unknown>;
      categoryType: string;
      categoryOrder: number;
      subCategories: any[];
    };
  };
};

export type LookupParams = {
  category: string;
  name: string;
};

export type LookupResponseValues = Array<{
  type: string;
  id: number;
  key: string;
  lookupId: number;
  valueType: string;
  payload: string;
  value: string;
}>;

export type LookupResponse = {
  name: string;
  category: string;
  type: string;
  valueType: string;
  values: LookupResponseValues;
  totalElements: number;
  page: number;
};
