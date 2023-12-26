const images = () => {
  return {
    logo: require('./assets/images/logo.png'),
    translate: require('./assets/images/languageSwitch.png'),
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
      passcode_illustration: require('./assets/images/otp/passcode.png'),
    },
    tips: {
      tip_1: require('./assets/images/tips/card-pana.png'),
      tip_2: require('./assets/images/tips/Wallet-amico.png'),
    },
  };
};
export default images;
