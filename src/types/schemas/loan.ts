interface LoanHeader {
  statusCode: string;
  errorMsg: string;
  key: string;
  description: string;
  providerCode: string;
  providerDescription: string;
  messageType: string;
}

interface AmortizationSchedule {
  id: number;
  interestPayed: number;
  principal: number;
  repayment: number;
  startingBalance: number;
  newBalance: number;
  date: number;
  status: string;
}

export interface Loan {
  loanId: number;
  refundAccountNumber: string;
  loanType: string;
  loanTypeCode: string;
  originalAmount: number;
  remainingCapital: number;
  installmentAmount: number;
  nextTermAmount: number;
  firstTermDate: number;
  lastTermDate: number;
  establishmentDate: number;
  nextPaymentDate: number;
  status: string;
  amortizationSchedules: AmortizationSchedule[];
  clazz: string;
}

export interface LoansResponse {
  header: LoanHeader;
  body: {
    type: string;
    result: Loan[];
  };
}
