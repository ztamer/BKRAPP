export enum ProcessErrorEnum {
  criteria = 'criteria',
  age = 'INVALID_AGE',
  blocked = 'blocked',
  niid = 'niid',
  phoneNumber = 'phone_number',
  accountExist = 'account_exist',
  governorateBlacklist = 'governorate_blacklist',
  nidNotValid = 'nid_not_valid',
  userAlreadyExist = 'user_already_exist',
  amlBlacklist = 'aml_blacklist',
  outRightReject = 'OUT_RIGHT_REJECT',
  amountUnderMin = 'eligible_amount_under_min_configured',
  incomeUnderMin = 'income_amount_under_min_configured',
  occupationBlacklist = 'occupation_blacklist',
  notAllowed = 'not_allowed',
  customerBlacklist = 'customer_blacklist',
  maxBookedLoanReached = 'max_booked_loan_reached',
}

export const exceptionProcessErrorEnum: {
  [key: string]: ProcessErrorEnum;
} = {
  'FAB.ONBOARDING.8': ProcessErrorEnum.notAllowed,
  'FAB.ONBOARDING.7': ProcessErrorEnum.niid,
  'FAB.ONBOARDING.4': ProcessErrorEnum.blocked,
  'FAB.ONBOARDING.3': ProcessErrorEnum.phoneNumber,
  'FAB.ONBOARDING.1': ProcessErrorEnum.accountExist,
  governorate_blacklist: ProcessErrorEnum.governorateBlacklist,
  nid_not_valid: ProcessErrorEnum.nidNotValid,
  user_already_exist: ProcessErrorEnum.userAlreadyExist,
  aml_blacklist: ProcessErrorEnum.amlBlacklist,
  INVALID_AGE: ProcessErrorEnum.age,
  OUT_RIGHT_REJECT: ProcessErrorEnum.outRightReject,
  eligible_amount_under_min_configured: ProcessErrorEnum.amountUnderMin,
  income_amount_under_min_configured: ProcessErrorEnum.incomeUnderMin,
  occupation_blacklist: ProcessErrorEnum.occupationBlacklist,
  customer_blacklist: ProcessErrorEnum.customerBlacklist,
  max_booked_loan_reached: ProcessErrorEnum.maxBookedLoanReached,
};

export const exitReasons = [
  ProcessErrorEnum.governorateBlacklist,
  ProcessErrorEnum.nidNotValid,
  ProcessErrorEnum.userAlreadyExist,
  ProcessErrorEnum.amlBlacklist,
  ProcessErrorEnum.age,
  ProcessErrorEnum.outRightReject,
  ProcessErrorEnum.amountUnderMin,
  ProcessErrorEnum.incomeUnderMin,
  ProcessErrorEnum.occupationBlacklist,
  ProcessErrorEnum.customerBlacklist,
  ProcessErrorEnum.maxBookedLoanReached,
];

export const businessCodes = [
  'FAB.ONBOARDING.1',
  'FAB.ONBOARDING.3',
  'FAB.ONBOARDING.4',
  'FAB.ONBOARDING.7',
  'FAB.ONBOARDING.8',
];
