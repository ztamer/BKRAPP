import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const StyledEditIcon: StyledIconComponent = ({
  strokeColor = '#006A73',
  size = 0,
  color = 'none',
}) => {
  const { width, height } = getImageAutoHeightDimensions(24, 24, size);
  return SvgXml({
    xml: `<svg width="${width}" height="${height}" fill=${color} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21">   <path d="M4.35307 5.47038H3.23538C2.64252 5.47038 2.07394 5.70589 1.65473 6.12509C1.23551 6.5443 1 7.11286 1 7.70571V17.7647C1 18.3575 1.23551 18.9261 1.65473 19.3453C2.07394 19.7645 2.64252 20 3.23538 20H13.2946C13.8874 20 14.456 19.7645 14.8752 19.3453C15.2945 18.9261 15.53 18.3575 15.53 17.7647V16.647M14.4114 3.23545L17.7645 6.58844M19.3125 5.00694C19.7527 4.56675 20 3.96973 20 3.34721C20 2.72469 19.7527 2.12767 19.3125 1.68748C18.8723 1.24729 18.2753 1 17.6527 1C17.0302 1 16.4332 1.24729 15.993 1.68748L7.19183 10.457C6.80502 10.8424 6.5876 11.366 6.5876 11.9121V12.358C6.5876 13.4924 7.50726 14.4121 8.64171 14.4121H9.08769C9.63374 14.4121 10.1573 14.1947 10.5427 13.8079L19.3125 5.00694Z" stroke=${strokeColor} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </svg>`,
  });
};
