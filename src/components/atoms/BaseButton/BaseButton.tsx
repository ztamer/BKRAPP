import React from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import {
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

interface BaseButtonProps {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  width?: number;
  height?: number;
  light?: boolean;
  disabled?: boolean;
}

const BaseButton: React.FC<BaseButtonProps> = ({
  label,
  onPress,
  height,
  width,
  style,
  labelStyle,
  light,
  disabled = false,
}) => {
  const { common, layout, backgrounds, borders } = useTheme();

  return (
    <TouchableOpacity
      style={[
        borders.rounded_50,
        common.borderOne,
        borders.w_1,
        borders.primary,
        light ? backgrounds.primary : backgrounds.light,
        disabled && common.backgroundDisabledBlue,
        layout.center,
        style,
        {
          width: width ?? moderateScale(100),
          height: height ?? moderateScale(48),
        },
      ]}
      onPress={onPress}>
      <BaseText
        variant={TextVariant.H3}
        textAlign={'center'}
        color={light ? 'primaryLight' : 'primary'}
        style={labelStyle}>
        {label}
      </BaseText>
    </TouchableOpacity>
  );
};
export default BaseButton;
