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
  ChallengesModule,
  FingerPrintModule,
} from '@retail/rise-frontend-state-management';
import {
  AlertModule,
  ChallengeModule,
  LoaderModule,
  LoanModule,
  MerchantModule,
  UserIdentityModule,
  LookupModule,
  DecisionTablesModule,
  PaymentCardsModule,
  AuthLocalModule,
  NotificationsModule,
  NavigationModule,
  FeedbackModule,
} from './localStore';

/**
 * Registering all State management modules
 */
const activeModules = [
  AuthModule.moduleInstance,
  ChallengeModule.ChallengemoduleInstance,
  ChallengesModule.moduleInstance,
  AlertModule.AlertModuleInstance,
  LoaderModule.LoaderModuleInstance,
  LoanModule.LoanModuleInstance,
  UserIdentityModule.UserIdentityModuleInstance,
  MerchantModule.MerchantModuleInstance,
  TransferModule.moduleInstance,
  BusinessProcessModule.moduleInstance,
  LegalNoticeModule.moduleInstance,
  CommonModule.moduleInstance,
  SecretQuestionModule.moduleInstance,
  CustomModule.moduleInstance,
  OcrModule.moduleInstance,
  OffersModule.moduleInstance,
  LookupModule.LookupModuleInstance,
  DecisionTablesModule.DecisionTablesModuleInstance,
  PaymentCardsModule.PaymentCardsModuleInstance,
  AuthLocalModule.AuthLocalModuleInstance,
  NotificationsModule.NotificationModuleInstance,
  NavigationModule.NavigationModuleInstance,
  FeedbackModule.FeedbackModuleInstance,
  FingerPrintModule.moduleInstance,
];

export default activeModules;
