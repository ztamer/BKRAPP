import { OtpChallengeHandler } from "./otpChallengeHandler";
import { SecretQuestionChallengeHandler } from "./secretQuestionChallengeHandler";
import {
  CoreChallengeHandler,
  CoreChallengeHandlersMapping,
  LoggerService,
} from "rise-frontend-core";
import { CheckPasswordChallengeHandler } from "./checkPasswordChallenge";

class ChallengeHandlersMapping extends CoreChallengeHandlersMapping {
  static getChallengeHandlerClassByStatusCode(responseCode: string): any {
    switch (responseCode) {
      case "OTP.300":
        return OtpChallengeHandler;
      case "SEQ-404":
        return SecretQuestionChallengeHandler;
      case "PWC.300":
        return CheckPasswordChallengeHandler;

      default: {
        LoggerService.warn(
          "ChallengeHandlersMapping::getChallengeHandlerClassByStatusCode: Response code " +
            responseCode +
            " is not implemented"
        );
        return CoreChallengeHandler;
      }
    }
  }
}
export default ChallengeHandlersMapping;
