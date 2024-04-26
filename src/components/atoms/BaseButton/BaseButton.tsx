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
        borders.rounded_10,
        common.borderOne,
        borders.w_1,
        borders.primary,
        light ? backgrounds.light : backgrounds.primary,
        disabled && common.backgroundDisabledBlue,
        layout.center,
        style,
        {
          width: width ?? moderateScale(201),
          height: height ?? moderateScale(60),
        },
      ]}
      onPress={onPress}>
      <BaseText
        variant={TextVariant.H3}
        textAlign={'center'}
        color={light ? 'primary' : 'light'}
        style={labelStyle}>
        {label}
      </BaseText>
    </TouchableOpacity>
  );
};
export default BaseButton;
