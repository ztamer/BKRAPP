import { IllustrationName } from '@/enums/Illustration';

const images = () => {
  return {
    loader: require('./assets/images/Loader/Loader.gif'),
    logo: require('./assets/images/logo.png'),
    flag: require('./assets/images/flag.png'),
    completeLogo: require('./assets/images/completeLogo.png'),
    underConstruction: require('./assets/images/temp/under_construction.png'),
    accessDenied: require('./assets/images/AccessDenied.png'),
    noDataFound: require('./assets/images/noDataFound.png'),
    translate: require('./assets/images/translate.png'),
    defaultIllustration: require('./assets/images/default-illustration.png'),
    defaultImage: require('./assets/images/no-image.png'),
    welcome: {
      illustration: require('./assets/images/welcome/welcome-1.png'),
    },
    scan: {
      identityCard: require('./assets/images/scan/EG_ID_card.png'),
      scan_illustration: require('./assets/images/scan/idScan.png'),
    },
    termsAndPolicies: {
      terms: require('./assets/images/termsAndPolicies/file_illustration.png'),
    },
    otp: {
      illustration: require('./assets/images/otp/otp.png'),
    },
    paymentMethods: {
      masterCard: require('./assets/images/payment/Mastercard_logo.png'),
      instaPayLogo: require('./assets/images/payment/instaPayLogo.png'),
      fawriLogo: require('./assets/images/payment/fawryLogo.png'),
      fawri: require('./assets/images/payment/fawri.png'),
    },
    simulator: {
      congrats: require('./assets/images/simulator/congrats.png'),
    },
    tips: {
      tip_1: require('./assets/images/tips/card-pana.png'),
      tip_2: require('./assets/images/tips/Wallet-amico.png'),
      tip_3: require('./assets/images/tips/tip3.png'),
    },
    illustration: {
      [IllustrationName.OTP]: require('./assets/images/illustration/otp.png'),
      [IllustrationName.PASS_CODE]: require('./assets/images/illustration/passcode.png'),
      [IllustrationName.Cards]: require('./assets/images/illustration/cards.png'),
      [IllustrationName.NO_INTERNET]: require('./assets/images/illustration/no-internet.png'),
      [IllustrationName.NO_DATA_FOUND]: require('./assets/images/illustration/no-data-found.png'),
    },
  };
};
export default images;
