import { IllustrationName } from '@/enums/Illustration';

const images = () => {
  return {
    logo: require('./assets/images/logo.png'),
    translate: require('./assets/images/translate.png'),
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
    tips: {
      tip_1: require('./assets/images/tips/card-pana.png'),
      tip_2: require('./assets/images/tips/Wallet-amico.png'),
      tip_3: require('./assets/images/tips/tip3.png'),
    },
    deals: {
      deal_1: require('./assets/images/deals/category1.png'),
      deal_2: require('./assets/images/deals/category2.png'),
      deal_3: require('./assets/images/deals/category3.png'),
    },
    home: {
      home_1: require('./assets/images/home/BIS.png'),
      home_2: require('./assets/images/home/BICC.png'),
      home_3: require('./assets/images/home/DIS.png'),
    },
    illustration: {
      [IllustrationName.OTP]: require('./assets/images/illustration/otp.png'),
      [IllustrationName.PASS_CODE]: require('./assets/images/illustration/passcode.png'),
      [IllustrationName.Cards]: require('./assets/images/illustration/cards.png'),
      [IllustrationName.NO_INTERNET]: require('./assets/images/illustration/no-internet.png'),
      [IllustrationName.NO_DATA_FOUND]: require('./assets/images/illustration/no-data-found.png'),
      [IllustrationName.LOGO]: require('./assets/images/completeLogo.png'),
    },
  };
};
export default images;
