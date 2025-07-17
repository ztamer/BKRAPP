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
  title: {
    ar?: string;
    fr?: string;
    en?: string;
  };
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
  merchantName?: string;
  id: number;
  academicYear: AcademicYearDto;
  tuitionFees: TuitionFeesDto;
}

export type MerchantBranchDto = {
  id: number;
  keycloakId: string;
  name: string;
  phoneNumber: string;
  email: string;
  audience: string;
  governorate: string;
  area: string;
  address: string;
  contactNumber: string;
  branchNameEn: string;
  branchNameAr: string;
  website: string;
  displayNameEn: string;
  displayNameAr: string;
  consented: boolean;
  admissionStartDate: string;
  numberOfStudents: string;
  merchantBranchType: string;
  descriptionEn: string;
  descriptionAr: string;
  featured: boolean;
  merchant: {
    id: number;
    nameAr: string;
    nameEn: string;
    agreementType: boolean;
    merchantCategory: string;
  };
  rebateType: string;
  rebateValue: number;
  repaymentCycleNbrDays: number;
  status: string;
  logo: {
    uuid: string;
    fullUrl: string;
  };
  academicLevel: string;
  merchantBranchAcademicYears: Array<{
    id: number;
    academicYear: {
      id: number;
      nameEn: string;
      nameAr: string;
      descriptionEn: string;
      descriptionAr: string;
      curriculum: {
        id: number;
        nameEn: string;
        nameAr: string;
        descriptionEn: string;
        descriptionAr: string;
      };
    };
    minTuition: number;
    maxTuition: number;
  }>;
  referencePersons: Array<{
    id: number;
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
  }>;
  bankDetails: Array<{
    id: number;
    bankName: string;
    accountNumber: string;
    iban: string;
    accountName: string;
    swiftCode: string;
    defaultBank: boolean;
    country: string;
    city: string;
    accountTitle: string;
    branchName: string;
  }>;
  admissionDetails: Array<{
    id: number;
  }>;
  agreementType: boolean;
  username: string;
};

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

type MerchantConfig = {
  id: number;
  academicYear: AcademicYearDto;
  minTuition: number;
  maxTuition: number;
};

export interface MerchantBranchDetails {
  nameEn: string;
  nameAr: string;
  displayNameEn: string;
  displayNameAr: string;
  consented: boolean;
  descriptionEn: string;
  descriptionAr: string;
  curriculums?: string[] | null;
  grades?: string[] | null;
  studentNumber: string;
  minimumFees: number;
  maximumFees: number;
  latitude?: number;
  longitude?: number;
  admissionStartDate: string;
  address: string;
  logo: string;
  fullUrlLogo: string;
  images?: string[] | null;
  uuidImages?: string[] | null;
  curriculumConfig?: CurriculumConfigEntity[] | null;
  phoneNumber: string;
  email: string;
  website: string;
  strGrades: string;
}
export interface CurriculumConfigEntity {
  id: number;
  nameEn: string;
  nameAr: string;
  merchantConfig: Array<MerchantConfig>;
}

export interface Curriculum {
  id?: number;
  nameEn?: string;
  nameAr?: string;
}

interface AcademicYear {
  id?: number;
  nameEn?: string;
  nameAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  curriculum?: Curriculum;
  displayOrder?: number;
}

export interface MerchantBranchAcademicYear {
  id?: number;
  academicYear?: AcademicYear;
}

interface ReferencePerson {
  id?: number;
  firstName?: string;
  lastName?: string;
  position?: string;
  mobile?: string;
  landLineNumber?: string;
  email?: string;
}

interface BankDetail {
  id?: number;
  bankName?: string;
  accountNumber?: string;
  iban?: string;
  accountName?: string;
  swiftCode?: string;
  defaultBank?: boolean;
  country?: string;
  city?: string;
  accountTitle?: string;
}

interface AdmissionDetail {
  id?: number;
  fullName?: string;
  contactNumber?: string;
  admissionEmail?: string;
}

export interface Merchant {
  id?: number;
  nameAr?: string;
  nameEn?: string;
  status?: string;
  agreementType?: boolean;
  merchantCategory?: string;
  merchantType?: string;
}

export interface MerchantBranch {
  id?: number;
  keycloakId?: string;
  name?: string;
  phoneNumber?: string;
  email?: string;
  audience?: string;
  governorate?: string;
  area?: string;
  branchType?: string;
  contactNumber?: string;
  contactNumber2?: string;
  contactNumber3?: string;
  branchNameEn?: string;
  branchNameAr?: string;
  website?: string;
  merchantBranchType?: string;
  order?: number;
  featured?: boolean;
  merchant?: Merchant;
  merchantBranchAcademicYears?: MerchantBranchAcademicYear[];
  referencePersons?: ReferencePerson[];
  bankDetails?: BankDetail[];
  admissionDetails?: AdmissionDetail[];
  username?: string;
}

export type ImageResult = {
  name: string;
  content: string;
};
