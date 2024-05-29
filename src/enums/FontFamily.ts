import { isRTL } from '@/helpers/utils';

enum FontFamilyType {
  primary = 'IBMPlexSans-Regular',
  primarySemiBold = 'IBMPlexSans-SemiBold',
  primaryBold = 'IBMPlexSans-Bold',
  primaryExtraBold = 'IBMPlexSans-Bold',
  primaryMedium = 'IBMPlexSans-Medium',
  primaryLight = 'IBMPlexSans-Light',
}
enum FontFamilyTypeAR {
  primary = 'IBMPlexSansArabic-Regular',
  primarySemiBold = 'IBMPlexSansArabic-SemiBold',
  primaryBold = 'IBMPlexSansArabic-Bold',
  primaryExtraBold = 'IBMPlexSansArabic-Bold',
  primaryMedium = 'IBMPlexSansArabic-Medium',
  primaryLight = 'IBMPlexSansArabic-Light',
}

export default isRTL ? FontFamilyTypeAR : FontFamilyType;
