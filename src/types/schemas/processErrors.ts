import { ProcessErrorEnum } from '@/enums/ProcessErrors';

export type ProcessErrorExitReason =
  | ProcessErrorEnum.governorateBlacklist
  | ProcessErrorEnum.nidNotValid
  | ProcessErrorEnum.userAlreadyExist
  | ProcessErrorEnum.amlBlacklist
  | ProcessErrorEnum.age
  | ProcessErrorEnum.outRightReject
  | ProcessErrorEnum.amountUnderMin
  | ProcessErrorEnum.incomeUnderMin;

export type ProcessExceptionBusinessCode =
  | 'FAB.ONBOARDING.4'
  | 'FAB.ONBOARDING.7'
  | 'FAB.ONBOARDING.3'
  | 'FAB.ONBOARDING.1';
