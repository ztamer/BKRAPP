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
} from 'rise-frontend-state-management';
import {
  AlertModule,
  ChallengeModule,
  LoaderModule,
  OnboardingProcessModule,
} from './localStore';

/**
 * Registering all State management modules
 */
const activeModules = [
  AuthModule.moduleInstance,
  ChallengeModule.ChallengemoduleInstance,
  AlertModule.AlertModuleInstance,
  LoaderModule.LoaderModuleInstance,
  OnboardingProcessModule.OnboardingProcessModuleInstance,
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
