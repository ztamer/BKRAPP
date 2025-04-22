export interface MasterSegment {
  name: string;
  createdDate: number;
  lastModifiedDate: number;
}

export interface Segment {
  id: number;
  name: string;
  description: string;
  code: string;
  createdDate: number;
  lastModifiedDate: number;
  masterSegment: MasterSegment;
}

export interface BankeriseServiceId {
  serviceName: string;
  processName: string;
}

export interface ServiceChannel {
  channel: string;
  enabled: boolean;
}

export interface BankeriseService {
  bankeriseServiceId: BankeriseServiceId;
  category: string;
  enabled: boolean;
  processType: string;
  serviceChannels: ServiceChannel[];
}

export interface RolesService {
  bankeriseService: BankeriseService;
  accessLevel: string;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  rolesServices: RolesService[];
  enabled: boolean;
}

export interface BankCustomer {
  id: number;
  customerNumber: string;
  segment: Segment;
  role: Role;
  bankName: string;
  branchName: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  customerNumber: string;
  photoUri: string;
  email: string;
  phoneNumber: string;
  dateCreated: number;
  bankCustomer: BankCustomer;
  removed: boolean;
  dateOfBirth: number;
  nationality: string;
  countryCode: string;
  countryName: string;
  fullAddress: string;
  cin: string;
  homePhoneNumber: string;
  officePhoneNumber: string;
  status: string;
  encodedImage: string;
}

export interface AuthCred {
  code: string;
  redirectUrl?: string;
}

export interface AuthState {
  currentUser: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  confirmPassword: any;
  updatePassword: any;
  updatePasswordFailure: any;
  forgotPassword: any;
  keycloakProcess: any;
  error: any;
  fingerPrintProcess: any;
  resetPassword: any;
  startSignup: any;
  logoutUrl: string | any;
}

export type AuthPayload = {
  currentUser: User;
};
export type AuthErrorPayload = any;
export interface PasswordPayload {
  clazz: string;
  customerNumber: string;
  requestId: string;
  key: string;
  password: string;
  serviceName: string;
  processName: string;
}
export interface ForgotPasswordPayload {
  params: ForgotParams;
}
export interface SignupPayload {
  customer_number: string;
  pin_number: string;
}
export interface ForgotParams {
  customerNumber: string;
  cin: string;
}
export interface ConfirmParams {
  customerNumber: string;
  pinNumber: string;
}

export type getChallengeInfoPayload = {
  requestId: string;
  handoverToken?: string;
};

export interface KeycloackUser {
  sub: string;
  agent_role: string;
  email_verified: boolean;
  user_id: string;
  name: string;
  groups: string[];
  preferred_username: string;
  given_name: string;
  family_name: string;
  email: string;
}
