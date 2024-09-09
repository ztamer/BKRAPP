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
  loansList: ILoanRequest | null;
  loanItem: DetailedFinanceRequest | null;
  loanDetails: ILoanDetails | null;
  loading: boolean;
  isPaymentFailed: boolean;
  isPaymentLoading: boolean;
  paymentResponsePayload: null | IPaymentResponse;
  isLoanDetailsLoading: boolean;
  activeLoanRequest: null | any;
  initiatePaymentObj: IStartPaymentSessionResponse | null;
  calculatorConfig: LoanConfiguration | null;
  error: null | any;
}

export interface ILoanRequest {
  detailedFinanceRequests: DetailedFinanceRequest[];
}
export interface DetailedFinanceRequest {
  totalOwing: number;
  totalOwingWithProfit: number;
  nextRepaymentAmount: number;
  nextRepaymentLateAmount: number;
  nextRepaymentLateAmountWithoutPenalty: number;
  nextRepaymentDate: string;
  monthsRemaining: number;
  monthsRemainingLate: number;
  partialPayment: number;
  latePaymentAmount: number;
  product: string;
  productTitle: string;
  totalPaid: number;
  totalRequestedAmount: number;
  totalProfitAmount: number;
  totalDueAmount: number;
  requestDate: string;
  dueDays: number;
  currentStatus: InstallmentStatus;
  loanSchedules: LoanSchedule[];
  loanSchedulesPaid: any[];
  loanSchedulesUnpaid: LoanSchedule[];
  loanSchedulesPartiallypaid: any[];
  loanSchedulesLateUnpaid: any[];
  loanSchedulesOwning: LoanSchedule[];
  loans: ILoan[];
  earlySettlementEnabled: boolean;
  serviceFee: number;
}
interface ILoan {
  financeReqId: number;
  profit: number;
  accountNumber: string;
  cuAccountID: number;
  product: string;
  date: string;
  balance: string;
  active: boolean;
  loanSchedule: LoanSchedule2[];
}
export interface LoanSchedule2 {
  cuAccountID: number;
  period: number;
  repaymentDate: string;
  totalRepayment: number;
  totalRepaymentPaid: string;
  feeRepayment: number;
  interestRepayment: number;
  interestAmtPaid: string;
  loanRepayment: number;
  loanRepaymentPaid: string;
  penaltyDue: number | null;
  penaltyDuePaid: string;
  outstandingFeeDue: string;
  outstandingFeeDuePaid: string;
  writtenOffAmount: string;
  balance: number;
  status: InstallmentStatus;
  repaidDate: string;
  repaymentAmount: number;
  lateDays: number;
  totalRepaymentString: string;
  feeRepaymentString: string;
  interestRepaymentString: string;
  loanRepaymentString: string;
  balanceString: string;
  dateChanged: boolean;
  nbrPurchase: number;
  nbrNotPaidPurchase: number;
}
interface LoanSchedule {
  period: number;
  repaymentDate: string;
  totalRepayment: number;
  totalRepaymentPaid: string;
  feeRepayment: number;
  interestRepayment: number;
  interestAmtPaid: string;
  loanRepayment: number;
  loanRepaymentPaid: string;
  penaltyDue: string;
  penaltyDuePaid: string;
  balance: number;
  status: string;
  repaymentAmount: number;
  lateDays: number;
  dateChanged: boolean;
  nbrPurchase: number;
  nbrNotPaidPurchase: number;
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

export interface IStartPaymentSession {
  amount: string;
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

export interface IGetLoansPayload {
  nid: string;
}
