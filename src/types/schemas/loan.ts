import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { InstallmentStatus } from './InstallmentStatus';
import { Languages } from '@/enums/Languages';

export interface IncomeDetails {
  availableDbrRoom: number;
  dbr: number;
  dbrAmount: number;
  highestCreditCardAmount?: number;
  id: number;
  liabilityAmount: number;
  monthlyIncome: number;
  preApprovedAmount: number;
  totalMonthlyObligation?: number;
  usedIncome: 'LIABILITY' | 'CREDIT_CARD' | 'ISCORE';
  approvedIncome?: boolean;
}

interface FabCustomer {
  audience: string;
  backImgTrx: string;
  createdDate: number;
  dateOfBirth: number;
  email: string;
  employedType: string;
  fabGender: string;
  fcn: string;
  firstNameAr: string;
  frontImgTrx: string;
  fullName: string;
  id: number;
  identityCarteExpiryDate: number;
  identityCarteReleaseDate: number;
  identityNumber: string;
  keycloakId: string;
  lastNameAr: string;
  maritalStatus: string;
  name: string;
  nbrDependents: number;
  occupation: string;
  phoneNumber: string;
  placeOfBirthAr: string;
  religion: string;
  riskCategory: string;
  riskScore: number;
  firstName: string;
  lastName: string;
  gender: string;
  country: string;
  city: string;
  address: string;
  homePhone: string;
  passportNumber: string;
  passportExpiryDate: string; // Assuming you'll handle the date format yourself
  userType: string;
  fullNameAr: string;
  motherName: string;
  placeOfBirth: string;
  cbsId: number;
  lastConnexionLang: string;
  limitBlocked: boolean;
  blockedReason: string;
  unblockedReason: string;
  adjustLimitLocked: boolean;
  adjustLimitLockedDate: string; // Assuming you'll handle the date format yourself
  income: number;
  updatedMaritalStatus: string;
  updatedEmploymentType: string;
  updatedOccupationTitle: string;
  updatedNbDependents: number;
  customerAddList: Array<{
    addressType: string;
    fullAddress: string;
    govAbacusId: number;
    governorate: string;
    id: number;
    negativeArea: false;
    policeStation: string;
    street: string;
  }>;
  customerContacts: {
    id: number;
    contactWay: string;
    contactType: string;
    value: string;
  }[];
  iscoreDetails: string[];
}

interface IscoreDetails {
  createdDate: number;
  customerSecurityIndicator: string;
  fabCustomer: FabCustomer;
  iscoreCustomerCategory: string;
  isDelinquent: boolean;
}
export interface Facility {
  id: number;
}

export interface ObjectDetails {
  facilityId: number;
}
export interface LoanRequest {
  accordedAmount: number;
  principalAccordedAmount: number;
  amountApplied: number;
  createdDate: string;
  customerJourney: string;
  expectedInstallment: number;
  id: number;
  incomes: Installment[];
  interestRate: number;
  iscoreDetails: IscoreDetails;
  facilities: Facility[][];
  highestCreditCardAmount: number;
  isNotHit: boolean;
  iscoreCustomerCategory: string;
  liabilityAmount: number;
  monthlyObligation: number;
  nbSecuredFacilities: number;
  nbUnsecuredFacilities: number;
  path: string;
  reportedDate: string;
  score: number;
  status: LoanStatusEnum;
  tenorApplied: number;
  transactionRef: string;
  principalApprovedAmount: number;
  nbrBlockedDays?: number;
}
interface LoanHeader {
  statusCode: string;
  errorMsg: string;
  key: string;
  description: string;
  providerCode: string;
  providerDescription: string;
  messageType: string;
}
export interface Installment {
  paymentDate: string;
  paymentAmount: number;
  status: 'PAID' | 'UNPAID';
  paymentMethod?: 'FAWRI' | 'PAYPAL';

  adminFeesAmount: number;
  availableDbrRoom: number;
  dbr: number;
  dbrAmount: number;
  enhancementDoc: string;
  id: number;
  interestPreApprovedAmount: number;
  isEnhancedIncome: boolean;
  monthlyIncome: number;
  preApprovedAmount: number;
  principalPreApprovedAmount: number;
  totalMonthlyObligation: number;
  usedIncome: string;
}

export interface Loan {
  id: number;
  createdDate: string; // Assuming you'll handle the date format yourself
  transactionRef: string;
  bookingDate: string; // Assuming you'll handle the date format yourself
  approvedAmount: number;
  tenorApplied: number;
  amountApplied: number;
  interestRate: number;
  expectedInstallment: number;
  status: string;
  termsAndConditions: {
    id: number;
    name: string;
    description: {
      [key: string]: string;
    };
    titles: {
      [key: string]: string;
    };
  };
  iscoreDetails: {
    id: number;
    score: number;
    nbUnsecuredFacilities: number;
    nbSecuredFacilities: number;
    iscoreCustomerCategory: string;
    customerSecurityIndicator: string;
    monthlyObligation: number;
    liabilityAmount: number;
    isNotHit: boolean;
    monthlyIncome: number;
    dbrRatio: number;
    dbrAmount: number;
    highestCreditCardAmount: number;
    path: string;
    createdDate: string; // Assuming you'll handle the date format yourself
    reportedDate: string; // Assuming you'll handle the date format yourself
    fabCustomer: FabCustomer;
  };
}

export interface LoanData {
  loanId: string;
  dueDate: string;
  status: InstallmentStatus;
  dueAmount: string;
  paidAmount: string;
  paidInstallments: string;
  totalInstallments: string;
  active: boolean;
}

export interface LoansResponse {
  header: LoanHeader;
  body: {
    type: string;
    result: Loan[];
  };
}

export type LoanCardLookup = Record<
  Languages,
  {
    title: string;
    description: string;
    button_text: string;
  }
>;
