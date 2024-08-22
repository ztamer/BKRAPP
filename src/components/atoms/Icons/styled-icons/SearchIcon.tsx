import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const SearchStyledIcon: StyledIconComponent = ({
  color = 'none',
  size = 0,
}) => {
  const { width, height } = getImageAutoHeightDimensions(88, 88, size);

  return SvgXml({
    xml: `<svg width=${width} height=${height} viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_1281_6915)">
<rect x="20" y="8" width="48" height="48" rx="24" fill=${color} shape-rendering="crispEdges"/>
<path d="M43 42C36.9249 42 32 37.0751 32 31C32 24.9249 36.9249 20 43 20C49.0751 20 54 24.9249 54 31C54 37.0751 49.0751 42 43 42Z" stroke="#2C2C2C" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M56 44L51 39" stroke="#2C2C2C" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_d_1281_6915" x="0" y="0" width="88" height="88" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="12" operator="erode" in="SourceAlpha" result="effect1_dropShadow_1281_6915"/>
<feOffset dy="12"/>
<feGaussianBlur stdDeviation="16"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.227451 0 0 0 0 0.247059 0 0 0 0.15 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1281_6915"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1281_6915" result="shape"/>
</filter>
</defs>
</svg>
 `,
  });
};
