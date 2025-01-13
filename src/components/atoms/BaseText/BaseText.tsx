import React from 'react';
import { useTheme } from '@/theme';
import { StyleProp, Text, TextProps, TextStyle, View } from 'react-native';
import { FontFamilyTypeEN, FontFamilyTypeAR } from '@/enums/FontFamily';
import { FontColors } from '@/types/theme/fonts';
import { isIOS } from '@/helpers/utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export enum TextVariant {
  H1 = 'H1',
  H2 = 'H2',
  H3 = 'H3',
  L = 'L',
  XL = 'XL',
  M = 'M',
  XM = 'XM',
  S = 'S',
  XS = 'XS',
}
type TextStyles = {
  [key: string]: any;
};

type TextAlignStyle = {
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
};
export enum TextWeight {
  Regular = 'Regular',
  Medium = 'Medium',
  SemiBold = 'SemiBold',
  Bold = 'Bold',
  ExtraBold = 'ExtraBold',
}
export type PropsType = {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: keyof FontColors;
  style?: StyleProp<TextStyle>;
  line?: 'bottom' | 'through';
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
} & TextProps;

export function BaseText({
  children,
  variant = TextVariant.L,
  weight = TextWeight.Regular,
  color,
  style,
  textAlign,
  line,
  ...textProps
}: PropsType) {
  const { fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const FontFamilyType = isRTL ? FontFamilyTypeAR : FontFamilyTypeEN;

  const fontFamily = (() => {
    switch (weight) {
      case TextWeight.Bold:
        return FontFamilyType.primaryBold;
      case TextWeight.SemiBold:
        return FontFamilyType.primarySemiBold;
      case TextWeight.ExtraBold:
        return FontFamilyType.primaryExtraBold;
      case TextWeight.Medium:
        return FontFamilyType.primaryMedium;
      case TextWeight.Regular:
      default:
        return FontFamilyType.primary;
    }
  })();

  const textStyles: TextStyles = (() => {
    switch (variant) {
      case TextVariant.H1:
        return {
          fontFamily: FontFamilyType.primaryBold,
          fontSize: fonts.size_20.fontSize,
        };
      case TextVariant.H2:
        return {
          fontFamily: FontFamilyType.primaryBold,
          fontSize: fonts.size_18.fontSize,
        };
      case TextVariant.H3:
        return {
          fontFamily: FontFamilyType.primaryBold,
          fontSize: fonts.size_16.fontSize,
        };
      case TextVariant.L:
        return {
          fontSize: fonts.size_20.fontSize,
        };
      case TextVariant.XL:
        return {
          fontSize: fonts.size_24.fontSize,
        };
      case TextVariant.M:
        return {
          fontSize: fonts.size_14.fontSize,
        };
      case TextVariant.XM:
        return {
          fontSize: fonts.size_16.fontSize,
        };
      case TextVariant.S:
        return {
          fontSize: fonts.size_12.fontSize,
        };
      case TextVariant.XS:
        return {
          fontSize: fonts.size_10.fontSize,
        };
      default:
        return {
          fontSize: fonts.size_16.fontSize,
        };
    }
  })();

  const textAlignStyle: TextAlignStyle = (() => {
    switch (textAlign) {
      case 'auto':
        return {
          textAlign: 'auto',
        };
      case 'left':
        return {
          textAlign: 'left',
        };
      case 'right':
        return {
          textAlign: 'right',
        };
      case 'center':
        return {
          textAlign: 'center',
        };
      case 'justify':
        return {
          textAlign: 'justify',
        };
      default:
        return {
          textAlign: 'auto',
        };
    }
  })();

  return (
    <>
      {line && (
        <View
          style={{
            borderBottomColor: fonts[color ?? 'dark'].color,
            borderBottomWidth: 1,
            position: 'absolute',
            left: 0,
            zIndex: 0,
            width: '100%',
            bottom: line === 'through' ? '50%' : 0,
          }}
        />
      )}
      <Text
        {...textProps}
        style={[
          {
            color: fonts[color ?? 'dark'].color,
            fontFamily,
            ...textStyles,
            ...textAlignStyle,
            ...(isRTL && isIOS && { textAlign: 'right' }),

            backgroundColor: line === 'through' ? 'white' : 'transparent',
          },
          style,
        ]}>
        {children}
      </Text>
    </>
  );
}

export default BaseText;
