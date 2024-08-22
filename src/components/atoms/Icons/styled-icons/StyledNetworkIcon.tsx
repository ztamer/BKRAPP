import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const StyledNetworkIcon: StyledIconComponent = ({ color, size = 0 }) => {
  const { width, height } = getImageAutoHeightDimensions(88, 88, size);

  return SvgXml({
    xml: `<svg width=${width} height=${height} viewBox="0 0 22 22" fill=${
      color ?? 'none'
    } xmlns="
http://www.w3.org/2000/svg">
<path d="M1.46632 7.99482H20.5337M11 21C16.5228 21 21 16.5228 21 11C21 5.47715 16.5228 1 11 1M11 21C5.47715 21 1 16.5228 1 11C1 5.47715 5.47715 1 11 1M11 21C13.2034 21 14.9896 16.5228 14.9896 11C14.9896 5.47715 13.2034 1 11 1M11 21C8.79658 21 7.01036 16.5228 7.01036 11C7.01036 5.47715 8.79658 1 11 1M1.46632 14.0052H20.5337" stroke="#006A73" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
 `,
  });
};
