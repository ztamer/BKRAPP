import { MerchantBranchAcademicYear } from './merchant';

export type DefaultAcademicYears = Array<{
  id: number;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  curriculum: {
    id: number;
    nameEn: string;
    nameAr: string;
    descriptionEn?: string;
    descriptionAr?: string;
  };
}>;

export type MerchantBranch = {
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
  admissionStartDate: string;
  numberOfStudents: string;
  merchantBranchType: string;
  descriptionEn: string;
  descriptionAr: string;
  order: number;
  featured: boolean;
  merchant: {
    id: number;
    nameAr: string;
    nameEn: string;
    agreementType: boolean;
    merchantCategory: string;
    merchantAcceptedGender: string;
  };
  rebateType: string;
  rebateValue: number;
  repaymentCycleNbrDays: number;
  status: string;
  logo: {
    uuid: string;
  };
  academicLevel: string;
  merchantBranchAcademicYears: Array<MerchantBranchAcademicYear>;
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
    fullName?: string;
    contactNumber?: string;
    admissionEmail?: string;
  }>;
  agreementType: boolean;
  username: string;
};

export type MerchantBranchResponse = {
  content: MerchantBranch[];
  pageable: {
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
  };
  totalPages: number;
  totalElements: number;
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
};
