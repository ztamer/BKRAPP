import { DarkTheme } from '@react-navigation/native';

import type { ThemeConfiguration } from '@/types/theme/config';

const colorsLight = {
  red400: '#F1E0DA',
  red500: '#C13333',
  red600: '#9E2E42',
  gray800: '#303030',
  gray500: '#565656',
  gray400: '#4D4D4D',
  gray300: '#565656',
  gray200: '#A1A1A1',
  gray100: '#DFDFDF',
  gray50: '#EFEFEF',
  purple500: '#44427D',
  purple100: '#E1E1EF',
  // Primary colors:
  primary: '#006A73',
  primaryLight: '#C3D72D',
  primaryLight100: '#DEEBED',
  primaryLight300: '#F9FBEA',
  primaryLight400: '#ecf3be',
  primaryLight500: '#D1E4E6',
  primaryLight600: '#E6F0F1',
  dark: '#2C2C2C',
  light: '#FFFFFF',
  base: '#F8FCFC',
  // Secondary colors:
  secondary: '#809ED1',
  secondaryDark: '#49499C',

  // lime Primary colors:
  primaryLime: '#C3D72D',
  primaryLimeDark: '#006A73',
  primaryLimeLight: '#E3DAD6',

  surfaceLime: 'rgba(249, 251, 234, 0.9)',

  // Alert colors:
  error: '#FF3B3B',
  errorLight: '#FEEDF0',
  success: '#1CC577',
  successLight: '#EAF9F6',

  // Accent colors:
  accent: '#FFB500',
  warning: '#FFF1CE',
  accentDark: '#FF9C48',
  alertingOrange: '#CC7E22',
  darkOrange: '#F8EBDC',

  // Grayscale colors:
  grayDark: '#C7C7D2',
  graySoft: '#DEDFE0',
  grayLight: '#C7C7D2',
  grayUltraLight: '#F9F9FA',
  shadowColor: '#4B7DE1',
  transaprent: 'transparent',

  // lime body colors:
  bodyGray2: '#727272',
} as const;

const colorsDark = {
  gray800: '#E0E0E0',
  gray400: '#969696',
  gray200: '#BABABA',
  gray100: '#000000',
  purple500: '#A6A4F0',
  purple100: '#252732',
  purple50: '#1B1A23',
  primary: '#2D3648',
} as const;

const sizes = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 23, 24, 30,
  32, 40, 50, 60, 80, 90, 100, 160, 180, 200,
] as const;

const fontFamilies = {
  bold: 'IBMPlexSans-Bold',
  italicBold: 'IBMPlexSans-BoldItalic',
  extraLight: 'IBMPlexSans-ExtraLight',
  italicExtraLight: 'IBMPlexSans-ExtraLightItalic',
  italic: 'IBMPlexSans-Italic',
  regular: 'IBMPlexSans-Regular',
  medium: 'IBMPlexSans-Medium',
  light: 'IBMPlexSans-Light',
  thin: 'IBMPlexSans-Thin',
  italicThin: 'IBMPlexSans-ThinItalic',
  semiBold: 'IBMPlexSans-SemiBold',
  semiBoldItalic: 'IBMPlexSans-SemiBoldItalic',
  italicMedium: 'IBMPlexSans-MediumItalic',
  italicLight: 'IBMPlexSans-LightItalic',
} as const;

export const config = {
  fonts: {
    sizes,
    colors: colorsLight,
    families: fontFamilies,
  },

  gutters: sizes,
  backgrounds: colorsLight,
  borders: {
    widths: [1, 2],
    radius: [4, 8, 10, 12, 16, 18, 20, 21, 22, 23, 24, 36, 40, 50],
    colors: colorsLight,
  },
  navigationColors: {
    primary: '#006A73',
    border: '#006A73',
    notification: '#006A73',
    text: colorsLight.gray50,
    background: colorsLight.gray50,
    card: colorsLight.gray50,
  },
  variants: {
    dark: {
      fonts: {
        colors: colorsDark,
      },
      backgrounds: colorsDark,
      navigationColors: {
        ...DarkTheme.colors,
        background: colorsDark.purple50,
        card: colorsDark.purple50,
      },
    },
  },
} as const satisfies ThemeConfiguration;
