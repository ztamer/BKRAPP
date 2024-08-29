import { SvgXml } from 'react-native-svg';
import {
  getImageAutoHeightDimensions,
  StyledIconComponent,
} from './icon-utils';

export const NotificationStyledIcon: StyledIconComponent = ({
  color = 'none',
  size = 0,
}) => {
  const { width, height } = getImageAutoHeightDimensions(88, 88, size);

  return SvgXml({
    xml: `<svg width="${width}" height="${height}" viewBox="0 0 88 88" fill="${color}" xmlns="http://www.w3.org/2000/svg"> <g filter="url(#filter0_d_2025_25677)"> <rect x="20" y="8" width="48" height="48" rx="24" fill="#F8FCFC" shape-rendering="crispEdges"/> <path d="M55 38.25C55 39.7625 53.7625 41 52.25 41H35.75C34.2375 41 33 39.7625 33 38.25C33 37.1973 33.5995 36.2778 34.4739 35.816C35.3047 35.3773 35.75 34.4428 35.75 33.5032V27.25C35.75 22.6937 39.4437 19 44 19C48.5563 19 52.25 22.6937 52.25 27.25V33.5032C52.25 34.4428 52.6953 35.3773 53.5261 35.816C54.4005 36.2778 55 37.1973 55 38.25Z" stroke="#2C2C2C" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M40 45H48" stroke="#2C2C2C" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </g> <defs> <filter id="filter0_d_2025_25677" x="0" y="0" width="88" height="88" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"> <feFlood flood-opacity="0" result="BackgroundImageFix"/> <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/> <feMorphology radius="12" operator="erode" in="SourceAlpha" result="effect1_dropShadow_2025_25677"/> <feOffset dy="12"/> <feGaussianBlur stdDeviation="16"/> <feComposite in2="hardAlpha" operator="out"/> <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.227451 0 0 0 0 0.247059 0 0 0 0.15 0"/> <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2025_25677"/> <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2025_25677" result="shape"/> </filter> </defs> </svg>`,
  });
};
