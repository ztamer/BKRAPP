import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { MutableRefObject } from 'react';
import {
  ProcessErrorExitReason,
  ProcessExceptionBusinessCode,
} from './processErrors';
import { SuccessScreenKey } from './processSuccess';

type Role = {
  id: number;
  name: string;
  applicationId: number;
  applicationAudience: string;
  applicationName: string;
};

type User = {
  id: number;
  nbrDependents: number;
  name: string;
  firstName: string;
  firstNameAr: string;
  fullName: string;
  fullNameAr: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  audience: string;
  hasAccounts: boolean;
  identityNumber: string;
  loginAccounts: Array<Company>;
  civility: string;
  employedType: string;
  idInformation: IDType;
};
export type Document = {
  id: string;
  dateCreated: string; // Assuming you'll handle the date format yourself
  createdBy: string;
  size: number;
  mimeType: string;
  sourceApplicationId: number;
  sourceApplicationName: string;
  metaData: {
    [key: string]: string; // Assuming additional properties are all strings
  };
  userAppId: number;
  userId: number;
  originalFileName: string;
  actualFileName: string;
  category: string;
  engineMetaData: string;
  contentProvider: string;
  documentProviderId: string;
  tempFile: boolean;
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
export type ErrorResponse = {
  businessCode: string;
  message: string;
};

export type BottomSheetRefType =
  MutableRefObject<BottomSheetModalMethods | null> | null;

export type FabTask = Task & {
  businessCode?: ProcessExceptionBusinessCode;
  exitReason?: ProcessErrorExitReason;
  successScreen?: SuccessScreenKey;
  message?: string;
};
