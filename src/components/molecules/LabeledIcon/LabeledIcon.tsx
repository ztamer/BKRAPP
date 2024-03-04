import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { FontColors } from '@/types/theme/fonts';

interface LabeledIconProps {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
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
}) => {
  const { layout, gutters, fonts } = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[layout.row, layout.center, style]}>
      {leftIcon && <View style={[gutters.marginRight_5]}>{leftIcon}</View>}
      <BaseText
        color={color ?? 'dark'}
        variant={TextVariant.M}
        style={[gutters.marginRight_5, underlineLabel && fonts.textUnderLine]}>
        {label}
      </BaseText>
      {rightIcon && <View style={[gutters.marginRight_5]}>{rightIcon}</View>}
    </TouchableOpacity>
  );
};
export default LabeledIcon;
