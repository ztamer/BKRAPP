import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { PaymentStatus } from '@/types/schemas/paymentStatus';

export type LocalizedText = {
  ar: string;
  en: string;
  fr: string;
};

export type Formula = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  value: string;
  unit: string;
  orderFormula: number;
};

export enum FactorType {
  IntervalFactor = 'intervalFactor',
  UniqueValueFactor = 'uniqueValueFactor',
}

export type IntervalFactor = {
  type: FactorType.IntervalFactor;
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  unit: string;
  hidden: boolean;
  fromApi: boolean;
  factorOrder: number;
  startValue: string;
  endValue: string;
};

export type UniqueValueFactor = {
  type: FactorType.UniqueValueFactor;
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  unit: string;
  hidden: boolean;
  fromApi: boolean;
  factorOrder: number;
  value: string;
};

export type Factor = IntervalFactor | UniqueValueFactor;

export type LoanCategory = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  clazz: string;
};

export type LoanConfiguration = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  active: boolean;
  segments: any[]; // Adjust the type based on the expected structure of segments
  formulas: Formula[];
  factors: Factor[];
  loanCategory: LoanCategory;
};

//? Loans Screen | Installments | Loan Details

export interface ILoanInitialState {
  loansList: DetailedFinanceRequest[] | null;
  isLoanListLoading: boolean;
  loanItem: DetailedFinanceRequest | null;
  loanDetails: ILoanDetails | null;
  loading: boolean;
  isPaymentFailed: boolean;
  isPaymentLoading: boolean;
  paymentResponsePayload: null | IPaymentResponse;
  isLoanDetailsLoading: boolean;

  // Early Settlement
  isEarlySettlementDetailsLoading: boolean;
  earlySettlementDetails: null | IGetEarlySettlementDetailsResponse;

  activeLoanRequest: null | any;
  initiatePaymentObj: IStartPaymentSessionResponse | null;
  calculatorConfig: LoanConfiguration | null;

  loanSupportingDocs?: SupportingDocument[];
  isLoadingLoanSupportingDocs: boolean;
  isSuccessLoanSupportingDocs?: boolean;

  error: null | any;
}

export interface DetailedFinanceRequest {
  totalOwing: number;
  nextRepaymentAmount: number;
  nextRepaymentDate: string;
  monthsRemaining: number;
  totalPaid: number;
  totalRequestedAmount: number;
  dueDays: number;
  currentStatus: InstallmentStatus;
  loans: ILoan[];
  serviceFee: number;
}
interface ILoan {
  financeReqId: number;
  cuAccountID: number;
  earlySettlementEnabled: boolean;
  active: boolean;
  loanSchedule: LoanSchedule[];
}
export interface LoanSchedule {
  repaymentDate: string;
  totalRepayment: number;
  penaltyDue: number | null;
  status: InstallmentStatus;
  dueDays?: number;
  remainingPaymentAmount: number;
  paymentLoan: PaymentLoan[];
}

export interface PaymentLoan {
  receiptNumber: string;
  amount: number;
  principal: number;
  interest: number;
  penalty: number;
  paymentStatus: LoanPaymentStatus;
  paymentDate: string;
  channel?: string;
}

export enum LoanPaymentStatus {
  FULLY_PAID = 'FULLY_PAID',
  UNPAID = 'UNPAID',
  DUE = 'DUE',
  OVERDUE = 'OVERDUE',
  GRACE_PERIOD = 'GRACE_PERIOD',
  PAID = 'PAID',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  EARLY_SETTLEMENT = 'EARLY_SETTLEMENT',
  UPCOMING = 'UPCOMING',
}

export interface ILoanDetails {
  term: number;
  adminFeesAmount: number;
  principalApprovedAmount: number;
  interestRate: number;
  installmentAmount: number;
  financeReqId: number;
}

export interface IGetLoanDetailsRequest {
  id: number;
}

export interface IGetEarlySettlementDetails {
  cuAccountID: number;
}

export interface IStartPaymentSession {
  amount: string;
  saveCard?: boolean;
  loanId?: number;
}

export interface IStartPaymentSessionResponse extends IStartPaymentSession {
  sessionId: string;
}

export interface IPaymentResponse {
  createdDate: number;
  lastModifiedDate: number;
  id: number;
  orderId: string;
  orderAmount: number;
  orderCurrency: string;
  sessionId: string;
  transactionId: string;
  cardToken: string;
  feeAmount: number;
  customerId: string;
  paymentStatus: PaymentStatus;
}

export interface IPaymentPayload {
  successIndicator: string;
  saveCard: boolean;
  isDefault: boolean;
  result: string;
  financeRequestId: number;
}

export interface IGetLoansPayload {
  nid: string;
}

export interface IPayWithSavedCardPayload {
  token: string;
  amount: number;
}

export interface SupportingDocument {
  id: string;
  dateCreated: number;
  lastModifiedDate: number;
  size: number;
  sourceApplicationId: number;
  sourceApplicationName: string;
  metaData: MetaData;
  originalFileName: string;
  category: string;
  documentProviderId: string;
  tempFile: boolean;
}

export interface MetaData {
  attached_by: string;
  process_instance_id: string;
  username: string;
  document_type: string;
  category: string;
  source: 'ENHANCEMENT' | 'SUPPORTING_DOCUMENTS';
}

export interface IGetLoanSupportingDocsPayload {
  referenceNumber: string;
}
export type IGetLoanSupportingDocsResponse = SupportingDocument[];

export interface IGetEarlySettlementDetailsResponse {
  principalAmount: number;
  interestAmount: number;
  feesAmount: number;
  totalAmount: number;
}
