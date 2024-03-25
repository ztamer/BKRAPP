export interface TuitionFeesDto {
  id: number | null;
  minAmount: number | null;
  maxAmount: number | null;
  merchantBranchAcademicYears: MerchantBranchAcademicYearDto[];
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
  logo: string;
  status: AccountStatus | null;
  agreementType: boolean | null;
  merchantCategory: string;
  merchantTypeEn: MerchantType | null;
  commercialRegister: string;
  merchantTypeAr: string;
  merchantBranches: MerchantBranchDto[];
}

export interface MerchantBranchAcademicYearDto {
  id: number;
  merchantBranch: MerchantBranchDto;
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
  governorate: string;
  area: string;
  address: string;
  branchType: MerchantType;
  contactNumber: string;
  email: string;
  website: string;
  merchantBranchType: MerchantBranchType;
  studentsNumber: number | null;
  gender: Gender | null;
  admissionStartingDate: Date | null;
  descriptionEn: string;
  descriptionAr: string;
  cifNumber: string;
  cbsId: string;
  merchant: MerchantDto;
  merchantBranchCurriculums: MerchantBranchCurriculumDto[];
  merchantBranchAcademicYears: MerchantBranchAcademicYearDto[];
  referencePersons: ReferencePersonDto[];
  bankDetails: BankDetailsDto[];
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
  id: number | null;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  academicLevel: AcademicLevelDto | null;
  merchantBranchAcademicYears: MerchantBranchAcademicYearDto[];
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
