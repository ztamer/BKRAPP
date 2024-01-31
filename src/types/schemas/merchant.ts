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
  { id: 'SCHOOL', valueAR: 'مدرسة', valueEn: 'School' },
  { id: 'UNIVERSITY', valueAR: 'جامعة', valueEn: 'University' },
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
