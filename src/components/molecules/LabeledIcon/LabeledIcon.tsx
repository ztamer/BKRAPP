import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { PropsType, TextVariant } from '@/components/atoms/BaseText/BaseText';
import { FontColors } from '@/types/theme/fonts';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';

interface LabeledIconProps {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  labelProps?: PropsType;
  label: string;
  underlineLabel?: boolean;
  color?: keyof FontColors;
  onPress: () => void;
}

const LabeledIcon: React.FC<LabeledIconProps> = ({
  leftIcon,
  rightIcon,
  label,
  underlineLabel = false,
  color,
  onPress,
  style,
  labelProps,
}) => {
  const { layout, gutters, fonts } = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        layout.row,
        layout.center,
        gutters.columnGap_5,
        style,
        i18next.language === Languages.AR && layout.rowReverse,
      ]}>
      {leftIcon && <View>{leftIcon}</View>}
      <BaseText
        color={color ?? 'dark'}
        variant={TextVariant.M}
        style={[underlineLabel && fonts.textUnderLine]}
        {...labelProps}>
        {label}
      </BaseText>
      {rightIcon && <View>{rightIcon}</View>}
    </TouchableOpacity>
  );
};
export default LabeledIcon;
