import { SvgXml } from 'react-native-svg';
import { StyledIconComponent } from './icon-utils';

export const StyledCheckBox: StyledIconComponent = () => {
  return SvgXml({
    xml: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="
http://www.w3.org/2000/svg">
<rect width="32" height="32" rx="8" fill="#006A73"/>
<path d="M25.5353 8.5165C24.9165 7.82761 23.9116 7.82805 23.292 8.5165L13.1957 19.7418L8.70838 14.7529C8.08875 14.064 7.08435 14.064 6.46472 14.7529C5.84509 15.4417 5.84509 16.5584 6.46472 17.2473L12.0737 23.4832C12.3833 23.8275 12.7893 24 13.1953 24C13.6013 24 14.0077 23.8279 14.3173 23.4832L25.5353 11.0109C26.1549 10.3225 26.1549 9.20535 25.5353 8.5165Z" fill="#C3D72D"/>
</svg>
 `,
  });
};
