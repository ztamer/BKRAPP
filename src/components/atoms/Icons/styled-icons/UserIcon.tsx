import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const UserStyledIcon: StyledIconComponent = ({ color, size = 0 }) => {
  const { width, height } = getImageAutoHeightDimensions(35, 35, size);

  return SvgXml({
    xml: `<svg width=${width} height=${height} viewBox="0 0 24 24" fill=${
      color ?? 'none'
    } xmlns="
http://www.w3.org/2000/svg">
<path d="M17.062 7.5C17.062 10.3995 14.7115 12.75 11.812 12.75C8.91251 12.75 6.56201 10.3995 6.56201 7.5C6.56201 4.60051 8.91251 2.25 11.812 2.25C14.7115 2.25 17.062 4.60051 17.062 7.5Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20.8761 20.2563C21.0126 21.0734 20.3279 21.75 19.4995 21.75H4.49951C3.67108 21.75 2.98641 21.0734 3.12289 20.2563C3.83442 15.9966 7.53782 12.75 11.9995 12.75C16.4612 12.75 20.1646 15.9966 20.8761 20.2563Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
 `,
  });
};
