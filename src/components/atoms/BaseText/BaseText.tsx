import React, { memo, useMemo } from 'react';
import { useTheme } from '@/theme';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import FontFamilyType from '@/enums/FontFamily';
import { FontColors } from '@/types/theme/fonts';

export enum TextVariant {
  H1 = 'H1',
  H2 = 'H2',
  H3 = 'H3',
  L = 'L',
  XL = 'XL',
  M = 'M',
  S = 'S',
  XS = 'XS',
}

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
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
} & TextProps;

export function BaseText({
  children,
  variant = TextVariant.L,
  weight = TextWeight.Regular,
  color,
  style,
  textAlign,
  ...textProps
}: PropsType) {
  const { fonts } = useTheme();

  const fontFamily = useMemo(() => {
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
  }, [weight, fonts]);

  const textStyles = useMemo(() => {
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
      case TextVariant.XL:
        return {
          fontSize: fonts.size_24.fontSize,
        };
      case TextVariant.M:
        return {
          fontSize: fonts.size_14.fontSize,
        };
      case TextVariant.S:
        return {
          fontSize: fonts.size_12.fontSize,
        };
      case TextVariant.XS:
        return {
          fontSize: fonts.size_10.fontSize,
        };
      case TextVariant.L:
      default:
        return {
          fontSize: fonts.size_16.fontSize,
        };
    }
  }, [variant, fonts]);

  return (
    <Text
      style={{
        color: fonts[color ?? 'dark'].color,
        fontFamily,
        ...textStyles,
        ...{ style },
        textAlign,
      }}
      {...textProps}>
      {children}
    </Text>
  );
}

export default memo(BaseText);
