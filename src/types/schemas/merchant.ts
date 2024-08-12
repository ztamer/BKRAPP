export interface TuitionFeesDto {
  id: number;
  minAmount: number;
  maxAmount: number;
}
export enum AccountStatus {
  ACTIVE,
  INACTIVE,
  BLOCKED,
  CLOSED,
  PENDING,
}
export enum MerchantType {
  UNIVERSITY = 'UNIVERSITY',
  SCHOOL = 'SCHOOL',
  NURSERY = 'NURSERY',
}
export interface IMerchantType {
  descriptionAr: string;
  descriptionEn: string;
  id: number;
  key: MerchantType;
  nameAr: string;
  nameEn: string;
}
export enum MerchantBranchType {
  MAIN_BRANCH,
  SUB_BRANCH,
}
export enum Gender {
  MALE,
  FEMALE,
  ذكر,
  أنثى,
}

export interface ReferencePersonDto {
  id: number | null;
  fullName: string;
  position: string;
  mobile: string;
  landLineNumber: string;
  email: string;
  merchantBranch: MerchantBranchDto | null;
}
export interface EducationalSystem {
  id: number;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
}
export interface MerchantDto {
  id: number;
  nameAr: string;
  nameEn: string;
  status: string;
  agreementType: boolean;
  merchantCategory: string;
  merchantType: string;
}

export interface MerchantBranchAcademicYearDto {
  merchantBranchId?: number;
  id: number;
  academicYear: AcademicYearDto;
  tuitionFees: TuitionFeesDto;
}

export interface MerchantBranchCurriculumDto {
  id: number;
  curriculum: CurriculumDto;
  merchantBranch: MerchantBranchDto;
}

export interface MerchantBranchDto {
  id: number;
  name: string;
  phoneNumber: string;
  email: string;
  audience: string;
  governorate: string;
  area: string;
  branchType: string;
  contactNumber: string;
  contactNumber2: string;
  contactNumber3: string;
  branchNameEn: string;
  branchNameAr: string;
  website: string;
  merchantBranchType: string;
  descriptionEn: string;
  descriptionAr: string;
  merchant: MerchantDto;
  merchantBranchAcademicYears: MerchantBranchAcademicYearDto[];
  username: string;
}

export interface CurriculumDto {
  id: number;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  academicLevel: AcademicLevelDto;
  merchantBranchCurriculums: MerchantBranchCurriculumDto[];
}

export interface BankDetailsDto {
  id: number;
  bankName: string;
  accountNumber: string;
  iban: string;
  accountName: string;
  swiftCode: string;
  document: string;
  defaultBank: boolean | null;
  country: string;
  city: string;
  merchantBranch: MerchantBranchDto | null;
}

export interface AcademicYearDto {
  id: number;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface AcademicLevelDto {
  id: number | null;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  curriculums: CurriculumDto[];
  academicYears: AcademicYearDto[];
}

export interface Response {
  content: MerchantBranchDto[];
  pageable: string;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  sort: {
    empty: boolean;
    unsorted: boolean;
    sorted: boolean;
  };
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface NewCurriculumDTO {
  nameEn: string;
  nameAr: string;
  academicYears: AcademicYearDto[];
}
export interface MerchantBranchsDTO {
  descriptionEn: string;
  descriptionAr: string;
  curriculums: NewCurriculumDTO[];
}
