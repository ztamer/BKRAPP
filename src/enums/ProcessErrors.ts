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
}

export const exceptionProcessErrorEnum: {
  [x: string]: ProcessErrorEnum;
} = {
  'FAB.ONBOARDING.4': ProcessErrorEnum.blocked,
  'FAB.ONBOARDING.7': ProcessErrorEnum.niid,
  'FAB.ONBOARDING.3': ProcessErrorEnum.phoneNumber,
  'FAB.ONBOARDING.1': ProcessErrorEnum.accountExist,
  governorate_blacklist: ProcessErrorEnum.governorateBlacklist,
  nid_not_valid: ProcessErrorEnum.nidNotValid,
  user_already_exist: ProcessErrorEnum.userAlreadyExist,
  aml_blacklist: ProcessErrorEnum.amlBlacklist,
  INVALID_AGE: ProcessErrorEnum.age,
};

export const exitReasons = [
  ProcessErrorEnum.governorateBlacklist,
  ProcessErrorEnum.nidNotValid,
  ProcessErrorEnum.userAlreadyExist,
  ProcessErrorEnum.amlBlacklist,
  ProcessErrorEnum.age,
];

export const businessCodes = [
  'FAB.ONBOARDING.1',
  'FAB.ONBOARDING.3',
  'FAB.ONBOARDING.4',
  'FAB.ONBOARDING.7',
];
