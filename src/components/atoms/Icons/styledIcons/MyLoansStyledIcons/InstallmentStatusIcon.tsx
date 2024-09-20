import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { SvgXml } from 'react-native-svg';
import { StyledIconComponent } from '../StyledIcon.type';
import { getImageAutoHeightDimensions } from '../icon-utils';

const StatusIcon = {
  DUE: '<path d="M19.0711 2.10043V4.92882M19.0711 4.92882H16.2427M19.0711 4.92882C17.2615 3.11916 14.7614 2 12 2C6.47716 2 2 6.47716 2 12C2 17.5228 6.47716 22 12 22C17.5228 22 22 17.5228 22 12M12.0324 7.00001V11.9516L15.4141 15.3334" stroke="#CC7E22" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>',
  GRACE_PERIOD:
    '<path d="M19.0711 2.10043V4.92882M19.0711 4.92882H16.2427M19.0711 4.92882C17.2615 3.11916 14.7614 2 12 2C6.47716 2 2 6.47716 2 12C2 17.5228 6.47716 22 12 22C17.5228 22 22 17.5228 22 12M12.0324 7.00001V11.9516L15.4141 15.3334" stroke="#CC7E22" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>',
  OVERDUE:
    '<path d="M12 8.72727V13.6364M4.54237 21H19.4576C20.8617 21 22 19.9011 22 18.5455C22 18.1089 21.882 17.699 21.675 17.3438L14.2174 4.25292C13.7817 3.50515 12.952 3 12 3C11.0481 3 10.2183 3.50515 9.78258 4.25292L2.32496 17.3438C2.11805 17.699 2 18.1089 2 18.5455C2 19.9011 3.13826 21 4.54237 21Z" stroke="#9E2E42" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z" fill="#9E2E42"/>',
  PARTIALLY_PAID:
    '<path d="M12 8.72727V13.6364M4.54237 21H19.4576C20.8617 21 22 19.9011 22 18.5455C22 18.1089 21.882 17.699 21.675 17.3438L14.2174 4.25292C13.7817 3.50515 12.952 3 12 3C11.0481 3 10.2183 3.50515 9.78258 4.25292L2.32496 17.3438C2.11805 17.699 2 18.1089 2 18.5455C2 19.9011 3.13826 21 4.54237 21Z" stroke="#9E2E42" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z" fill="#9E2E42"/>',
  PAID: '<path d="M8.36364 13.1888L10.5027 15.6364L15.6364 9.27273M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#006A73" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  FULLY_PAID:
    '<path d="M8.36364 13.1888L10.5027 15.6364L15.6364 9.27273M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#006A73" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
};

export const InstallmentStatusIcon: StyledIconComponent<{
  status: InstallmentStatus;
  // eslint-disable-next-line react/prop-types
}> = ({ size, color = 'none', status }) => {
  const { width, height } = getImageAutoHeightDimensions(24, 24, size);

  if (status === InstallmentStatus.UPCOMING) {
    return null;
  }

  return SvgXml({
    xml: `<svg width="${width}" height="${height}" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">${StatusIcon[status]}</svg>`,
  });
};
