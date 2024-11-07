import { TextStyle } from 'react-native';
import type { FontColors, FontFamilies, FontSizes } from '@/types/theme/fonts';
import type { UnionConfiguration } from '@/types/theme/config';
import { config } from '@/theme/_config';
import { rgba } from 'polished';

export const generateFontColors = (configuration: UnionConfiguration) => {
  return Object.entries(configuration.fonts.colors ?? {}).reduce(
    (acc, [key, value]) => {
      return Object.assign(acc, {
        [`${key}`]: {
          color: value,
        },
      });
    },
    {} as FontColors,
  );
};

export const generateFontFamilies = () => {
  return Object.entries(config.fonts.families ?? {}).reduce(
    (acc, [key, value]) => {
      return Object.assign(acc, {
        [`${key}`]: {
          fontFamily: value,
        },
      });
    },
    {} as FontFamilies,
  );
};

export const generateFontSizes = () => {
  return config.fonts.sizes.reduce((acc, size) => {
    return Object.assign(acc, {
      [`size_${size}`]: {
        fontSize: size,
      },
    });
  }, {} as FontSizes);
};

export const staticFontStyles = {
  uppercase: {
    textTransform: 'uppercase',
  },
  capitalize: {
    textTransform: 'capitalize',
  },
  alignCenter: {
    textAlign: 'center',
  },
  alignRight: {
    textAlign: 'right',
  },
  alignLeft: {
    textAlign: 'left',
  },
  textLight: {
    color: 'white',
  },
  textLeft: {
    textAlign: 'left',
  },
  textRight: {
    textAlign: 'right',
  },
  textError: {
    color: 'red',
  },
  textDark: {
    color: '#1E1E1E',
  },
  textPrimary: {
    color: '#006A73',
  },
  textSecondary: {
    color: '#0D4261',
  },
  textDisabled: {
    color: rgba('#0D4261', 0.5),
  },
  textTermsOfUse: {
    color: '#A29475',
  },
  textUnderLine: {
    textDecorationLine: 'underline',
  },
} as const satisfies Record<string, TextStyle>;
