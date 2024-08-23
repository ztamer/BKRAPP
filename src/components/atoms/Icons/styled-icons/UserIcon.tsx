import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const UserStyledIcon: StyledIconComponent = ({ size }) => {
  const { width, height } = getImageAutoHeightDimensions(20, 22, size);

  return SvgXml({
    xml: `<svg width="${width}" height="${height}" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.062 6.5C15.062 9.39949 12.7115 11.75 9.81201 11.75C6.91251 11.75 4.56201 9.39949 4.56201 6.5C4.56201 3.60051 6.91251 1.25 9.81201 1.25C12.7115 1.25 15.062 3.60051 15.062 6.5Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.8761 19.2563C19.0126 20.0734 18.3279 20.75 17.4995 20.75H2.49951C1.67108 20.75 0.986405 20.0734 1.12289 19.2563C1.83442 14.9966 5.53782 11.75 9.99951 11.75C14.4612 11.75 18.1646 14.9966 18.8761 19.2563Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
  });
};
