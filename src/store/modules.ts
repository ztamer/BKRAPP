import {
  CommonModule,
  LegalNoticeModule,
  OcrModule,
  OffersModule,
  SecretQuestionModule,
  TransferModule,
  ChallengesModule,
  FingerPrintModule,
} from '@retail/rise-frontend-state-management';
import {
  AuthModule,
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
  CustomModule,
  BusinessProcessModule,
} from './localStore';

/**
 * Registering all State management modules
 */
const activeModules = [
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
  AuthModule.moduleInstance,
];

export default activeModules;
