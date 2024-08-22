import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const MailStyledIcon: StyledIconComponent = ({ color, size = 0 }) => {
  const { width, height } = getImageAutoHeightDimensions(88, 88, size);

  return SvgXml({
    xml: `<svg width=${width} height=${height} viewBox="0 0 22 18" fill=${
      color ?? 'none'
    } xmlns="
http://www.w3.org/2000/svg">
<path d="M4.38983 4.55556L9.80153 10.4096C10.4634 11.1039 11.5366 11.1039 12.1985 10.4096L17.6102 4.55556M4.38983 13.4444L8.45763 9M13.5424 9L17.6102 13.4444M17.6102 17H4.38983C2.51767 17 1 15.4081 1 13.4444V4.55556C1 2.59187 2.51767 1 4.38983 1H17.6102C19.4823 1 21 2.59187 21 4.55556V13.4444C21 15.4081 19.4823 17 17.6102 17Z" stroke="#006A73" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
        `,
  });
};
