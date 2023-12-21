import { ComponentTheme } from '@/types/theme/theme';

const images = ({}: ComponentTheme) => {
  return {
    logo: require('./assets/images/logo.png'),
    welcome: {
      illustration: require('./assets/images/welcome/welcome-1.png'),
    },
    scan: {
      identityCard: require('./assets/images/scan/EG_ID_card.png'),
    },
  };
};
export default images;
