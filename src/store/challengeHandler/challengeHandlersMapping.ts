import {
  CoreChallengeHandler,
  CoreChallengeHandlersMapping,
  LoggerService,
} from '@platform/rise-frontend-core';
import { OtpChallengeHandler } from './otpChallengeHandler';
import { FingerPrintChallengeHandler } from './fingerPrintChallengeHandler';

class ChallengeHandlersMapping extends CoreChallengeHandlersMapping {
  static getChallengeHandlerClassByStatusCode(responseCode: string): any {
    switch (responseCode) {
      case 'OTP.300':
        return OtpChallengeHandler;
      case 'FPE_0001':
      case 'FPE_0002':
        return FingerPrintChallengeHandler;

      default: {
        LoggerService.warn(
          `ChallengeHandlersMapping::getChallengeHandlerClassByStatusCode: Response code ${responseCode} is not implemented`,
        );
        return CoreChallengeHandler;
      }
    }
  }
}
export default ChallengeHandlersMapping;
