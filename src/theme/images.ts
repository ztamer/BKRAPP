import { IllustrationName } from '@/enums/Illustration';

const images = () => {
  return {
    launcher: require('./assets/images/Loader/Lime.png'),
    loader: require('./assets/images/Loader/Loader.gif'),
    logo: require('./assets/images/logo.png'),
    flag: require('./assets/images/flag.png'),
    completeLogo: require('./assets/images/lime-logo.png'),
    completeLogoLight: require('./assets/images/logoLight.png'),
    accessDenied: require('./assets/images/AccessDenied.png'),
    underConstruction: require('./assets/images/illustration/under-construction-illutration.png'),
    noDataFound: require('./assets/images/noDataFound.png'),
    translate: require('./assets/images/translate.png'),
    defaultIllustration: require('./assets/images/default-illustration.png'),
    defaultImage: require('./assets/images/no-image.png'),
    welcome: {
      illustration: require('./assets/images/welcome/welcome-1.png'),
      headerBg: require('./assets/images/welcome/welcomeHeader.png'),
    },
    scan: {
      identityCard: require('./assets/images/scan/EG_ID_card.png'),
      scan_illustration: require('./assets/images/scan/idScan.png'),
      nid: require('./assets/images/scan/nid.png'),
      wellLit: require('./assets/images/scan/well-lit.png'),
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
      paymentSuccessful: require('./assets/images/payment/payment-success.png'),
    },
    simulator: {
      congrats: require('./assets/images/simulator/congrats.png'),
    },
    tips: {
      tip_1: require('./assets/images/tips/firstTip.png'),
      tip_2: require('./assets/images/tips/secondTip.png'),
      tip_3: require('./assets/images/tips/thirdTip.png'),
      illustration_tip_1: require('./assets/images/tips/illustration_tip_1.png'),
      illustration_tip_2: require('./assets/images/tips/illustration_tip_2.png'),
      illustration_tip_3: require('./assets/images/tips/illustration_tip_3.png'),
    },
    illustration: {
      [IllustrationName.OTP]: require('./assets/images/illustration/otp.png'),
      [IllustrationName.PASS_CODE]: require('./assets/images/illustration/passcode.png'),
      [IllustrationName.Cards]: require('./assets/images/illustration/cards.png'),
      [IllustrationName.NO_INTERNET]: require('./assets/images/illustration/no-internet.png'),
      [IllustrationName.NO_DATA_FOUND]: require('./assets/images/illustration/no-data-found.png'),
      [IllustrationName.ENHANCEMENT_SUCCESS]: require('./assets/images/illustration/enhancement-success.png'),
      [IllustrationName.ONBOARDING_SUCCESS]: require('./assets/images/illustration/onboarding-success.png'),
      [IllustrationName.SUPPORTING_DOCUMENTS_NEEDED]: require('./assets/images/illustration/support-docs-needed.png'),
      [IllustrationName.PROCESS_ERROR]: require('./assets/images/illustration/process-error.png'),
      [IllustrationName.NO_NETWORK]: require('./assets/images/illustration/no-network.png'),
      [IllustrationName.PROCESSING_TUITION]: require('./assets/images/illustration/tuition-processing.png'),
      [IllustrationName.NO_SAVED_CARDS]: require('./assets/images/illustration/no-saved-cards.png'),
    },
    common: {
      slider_dot: require('./assets/images/slider-dot.png'),
      slider_dot_active: require('./assets/images/slider-dot-active.png'),
      offerImg: require('./assets/images/offre-image.png'),
      schoolsIllustration: require('./assets/images/schools.png'),
      universitiesIllustration: require('./assets/images/universities.png'),
      nurseriesIllustration: require('./assets/images/nurseries.png'),
    },
    branches: {
      orouba: require('./assets/images/branches/orouba.png'),
      marghany: require('./assets/images/branches/marghany.png'),
      maadi: require('./assets/images/branches/maadi.png'),
      new_cairo: require('./assets/images/branches/new-cairo.png'),
    },
    paymentMethodsScreen: {
      banner: require('./assets/images/paymentMethods/banner.png'),
      instapay: require('./assets/images/paymentMethods/instapay.png'),
      instapayLarger: require('./assets/images/paymentMethods/instapay_larger.png'),
      fawry: require('./assets/images/paymentMethods/fawry.png'),
      fawryLarger: require('./assets/images/paymentMethods/fawry_larger.png'),
    },
    ProfileScreen: {
      profileInfo: require('./assets/images/profile/profile-info.png'),
      paymentCard: require('./assets/images/profile/payment-card.png'),
    },
    animations: {
      confetti: require('./assets/animations/confetti.json'),
      glassLoader: require('./assets/animations/glass-loader.json'),
      successPlant: require('./assets/animations/success-plant.json'),
      wobblingLemon: require('./assets/animations/wobbling-lemon-sms.json'),
    },
    emptyNotification: require('./assets/images/illustration/empty_notification_illustration.png'),
    HowItWorks: {
      howItWorksdefaultImage: require('./assets/images/howItWorks/how-it-works-default-illustration.png'),
      howItWorks_1: require('./assets/images/howItWorks/how-it-works-default-illustration.png'),
      howItWorks_2: require('./assets/images/howItWorks/how-it-works-2.png'),
      howItWorks_3: require('./assets/images/howItWorks/how-it-works-3.png'),
      howItWorks_4: require('./assets/images/howItWorks/how-it-works-4.png'),
    },
    defaultCardGrainy: require('./assets/images/default-card-grainy.png'),
  };
};
export default images;
