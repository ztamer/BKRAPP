type Role = {
  id: number;
  name: string;
  applicationId: number;
  applicationAudience: string;
  applicationName: string;
};

type User = {
  id: number;
  name: string;
  firstName: string;
  firstNameAr: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  audience: string;
  hasAccounts: boolean;
  identityNumber: string;
  loginAccounts: Array<Company>;
  civility: string;
  idInformation: IDType;
};

type IDType = {
  type: string;
  value: string;
};

type UserApp = {
  id: number;
  user: User;
  devices: Array<unknown>;
  role: Role;
  active: boolean;
  segmentAssignmentLevel: string;
  segmentAssignmentId: number;
  segmentId: number;
};

type Module = {
  name: string;
  features: Array<{ name: string }>;
};

type Modules = Array<Module>;
export type CurrentUser = {
  userApp: UserApp;
  modules: Modules;
};

export type Company = {
  id: {
    value: number;
    pathType: string;
  };
  company: {
    id: {
      value: string;
      pathType: string;
    };
    name: string;
    incorporationId: string;
    companyCategory: string;
    companyContact: {
      email: string;
    };
    activitySector: string;
    enabled: boolean;
    createdDate: number[];
    segmentAssignmentID: number;
    segmentAssignmentLevel: string;
    managerInfo: {
      firstName: string;
      lastName: string;
      email: string;
      idInformation: {
        value: string;
        type: string;
      };
      position: string;
    };
    companyParameters: any[];
    groups: {
      value: string;
      pathType: string;
    }[];
    useOverrideParams: boolean;
    incorporationType: string;
    validated: boolean;
    socialReason: {
      ar: string;
      fr: string;
    };
    commercialName: {
      ar: string;
      fr: string;
    };
    nationality: string;
    email: string;
  };
  userId: {
    value: number;
    pathType: string;
  };
  active: boolean;
  userServices: {
    id: number;
    service: string;
    subService: string;
    enabled: boolean;
    validationLevel: string;
    corporateUserRequestRole: string;
  }[];
  userType: string;
  parameters: {
    id: {
      value: number;
      pathType: string;
    };
    name: string;
    userId: {
      value: number;
      pathType: string;
    };
    referentialId: number;
    value: string;
  }[];
  accounts: any[];
  manager: boolean;
};
