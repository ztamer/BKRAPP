export interface AcademicLevel {
  id: number;
  subLevelTitle: string;
  fees: string;
}
export interface MerchantCategory {
  id: string;
  valueAR: string;
  valueEn: string;
}
export const MerchantCategories: MerchantCategory[] = [
  { id: 'SCHOOL', valueAR: 'مدرسة', valueEn: 'Schools' },
  { id: 'UNIVERSITY', valueAR: 'جامعة', valueEn: 'Universities' },
  { id: 'NURSERY', valueAR: 'حضانة', valueEn: 'Nurseries' },
];
export interface OrganizationLevel {
  id: number;
  levelTitle: string;
  academicLevels: AcademicLevel[];
}
export interface UniversityDataItem {
  id: number;
  imagePath: any;
  titleAR: string;
  EducationType?: 'SCHOOL' | 'UNIVERSITY';
  name: string;
  price: number | undefined;
  organizationLevels: OrganizationLevel[];
}

interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: {
    empty: boolean;
    unsorted: boolean;
    sorted: boolean;
  };
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

interface Sort {
  empty: boolean;
  unsorted: boolean;
  sorted: boolean;
}

export interface MerchantResponseData {
  content: UniversityDataItem[];
  pageable: Pageable;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}
