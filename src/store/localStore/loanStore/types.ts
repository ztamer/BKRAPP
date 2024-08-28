import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';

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

export interface ILoanRequest {
  availableLimit: number;
  totalOwing: number;
  totalOwingWithProfit: number;
  monthsRemaining: number;
  monthsRemainingLate: number;
  nextRepaymentDate: string;
  nextRepaymentAmount: number;
  nextRepaymentLateAmount: number;
  nextRepaymentLateAmountWithoutPenalty: number;
  latePaymentAmount: number;
  totalPaid: number;
  totalRequestedAmount: number;
  totalProfitAmount: number;
  totalDueAmount: number;
  dueDays: number;
  loanInstallmentStatus: string;
  loanSchedules: LoanSchedule[];
  loanSchedulesPaid: any[];
  loanSchedulesUnpaid: LoanSchedule[];
  loanSchedulesPartiallyPaid: any[];
  loanSchedulesLateUnpaid: any[];
  loanSchedulesOwning: LoanSchedule[];
  detailedFinanceRequests: DetailedFinanceRequest[];
}
interface DetailedFinanceRequest {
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
  loanSchedules: LoanSchedule[];
  loanSchedulesPaid: any[];
  loanSchedulesUnpaid: LoanSchedule[];
  loanSchedulesPartiallypaid: any[];
  loanSchedulesLateUnpaid: any[];
  loanSchedulesOwning: LoanSchedule[];
  loans: ILoan[];
}
export interface ILoan {
  financeReqId: number;
  profit: number;
  accountNumber: string;
  cuAccountID: number;
  product: string;
  date: string;
  balance: string;
  active: boolean;
  availableLimit: number;
  totalOwing: number;
  totalOwingWithProfit: number;
  monthsRemaining: number;
  monthsRemainingLate: number;
  nextRepaymentDate: string;
  nextRepaymentAmount: number;
  nextRepaymentLateAmount: number;
  nextRepaymentLateAmountWithoutPenalty: number;
  latePaymentAmount: number;
  totalPaid: number;
  totalRequestedAmount: number;
  totalProfitAmount: number;
  totalDueAmount: number;
  dueDays: number;
  loanInstallmentStatus: InstallmentStatus;
  loanSchedule: LoanSchedule[];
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
