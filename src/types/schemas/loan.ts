import { InstallmentStatus } from './InstallmentStatus';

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
  customerAddList: any[]; // Define the actual type for customerAddList
  customerContacts: any[]; // Define the actual type for customerContacts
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
}

interface IscoreDetails {
  createdDate: number;
  customerSecurityIndicator: string;
  fabCustomer: FabCustomer;
}
export interface Facility {
  id: number;
}

export interface ObjectDetails {
  facilityId: number;
}
export interface LoanRequest {
  accordedAmount: number;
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
  status: string;
  tenorApplied: number;
  transactionRef: string;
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
    fabCustomer: {
      id: number;
      name: string;
      firstName: string;
      lastName: string;
      email: string;
      phoneNumber: string;
      audience: string;
      keycloakId: string;
      createdDate: string; // Assuming you'll handle the date format yourself
      gender: string;
      country: string;
      city: string;
      address: string;
      homePhone: string;
      identityNumber: string;
      passportNumber: string;
      identityCarteExpiryDate: string; // Assuming you'll handle the date format yourself
      passportExpiryDate: string; // Assuming you'll handle the date format yourself
      userType: string;
      fullName: string;
      fullNameAr: string;
      firstNameAr: string;
      lastNameAr: string;
      motherName: string;
      dateOfBirth: string; // Assuming you'll handle the date format yourself
      placeOfBirth: string;
      placeOfBirthAr: string;
      religion: string;
      fabGender: string;
      maritalStatus: string;
      nbrDependents: number;
      employedType: string;
      occupation: string;
      cbsId: number;
      backImgTrx: string;
      frontImgTrx: string;
      lastConnexionLang: string;
      limitBlocked: boolean;
      blockedReason: string;
      unblockedReason: string;
      adjustLimitLocked: boolean;
      adjustLimitLockedDate: string; // Assuming you'll handle the date format yourself
      income: number;
      riskScore: number;
      riskCategory: string;
      updatedMaritalStatus: string;
      updatedEmploymentType: string;
      updatedOccupationTitle: string;
      updatedNbDependents: number;
      customerAddList: {
        customerAddressID: number;
        customerID: number;
        address: {
          address1: string;
          address2: string;
          address3: string;
          postalCode: number;
          townCity: string;
          countryID: number;
          stateID: string;
          state: string;
          country: string;
        };
        addressTypeID: number;
        dateMovedIn: string;
        dateMovedOut: string;
        primary: boolean;
      }[];
      customerContacts: {
        id: number;
        contactWay: string;
        contactType: string;
        value: string;
      }[];
      identityCarteReleaseDate: string; // Assuming you'll handle the date format yourself
      fcn: string;
      iscoreDetails: string[];
    };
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
