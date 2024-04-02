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

export interface LoansResponse {
  header: LoanHeader;
  body: {
    type: string;
    result: Loan[];
  };
}
