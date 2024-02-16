import {
  AuthModule,
  BusinessProcessModule,
  CommonModule,
  CustomModule,
  LegalNoticeModule,
  OcrModule,
  OffersModule,
  SecretQuestionModule,
  TransferModule,
} from '@retail/rise-frontend-state-management';
import {
  AlertModule,
  ChallengeModule,
  LoaderModule,
  LoanModule,
  MerchantModule,
  ValifyModule,
} from './localStore';

/**
 * Registering all State management modules
 */
const activeModules = [
  AuthModule.moduleInstance,
  ChallengeModule.ChallengemoduleInstance,
  AlertModule.AlertModuleInstance,
  LoaderModule.LoaderModuleInstance,
  LoanModule.LoanModuleInstance,
  ValifyModule.ValifyModuleInstance,
  MerchantModule.MerchantModuleInstance,
  TransferModule.moduleInstance,
  BusinessProcessModule.moduleInstance,
  LegalNoticeModule.moduleInstance,
  CommonModule.moduleInstance,
  SecretQuestionModule.moduleInstance,
  CustomModule.moduleInstance,
  OcrModule.moduleInstance,
  OffersModule.moduleInstance,
];

export default activeModules;
