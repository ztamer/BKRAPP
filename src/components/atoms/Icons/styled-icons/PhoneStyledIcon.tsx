import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const PhoneStyledIcon: StyledIconComponent = ({
  color = 'none',
  size = 0,
}) => {
  const { width, height } = getImageAutoHeightDimensions(88, 88, size);

  return SvgXml({
    xml: `<svg width=${width} height=${height} viewBox="0 0 21 20" fill=${color} xmlns="
http://www.w3.org/2000/svg">
<path d="M10.88 12.0901L8.24389 9.45403C7.51596 8.72611 7.51596 7.5459 8.24389 6.81802C8.97181 6.0901 8.97181 4.90988 8.24389 4.182L5.60783 1.54594C4.8799 0.818019 3.69969 0.818019 2.97181 1.54594C0.788042 3.72971 0.788042 7.27031 2.97181 9.45403L10.88 17.3622C13.0637 19.5459 16.6043 19.5459 18.788 17.3622C19.516 16.6342 19.516 15.454 18.788 14.7262L16.152 12.0901C15.4241 11.3622 14.2438 11.3622 13.516 12.0901C12.788 12.818 11.6079 12.818 10.88 12.0901Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
 `,
  });
};
