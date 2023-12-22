import React from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import {
  TouchableOpacity,
  Text,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface BaseButtonProps {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  width?: number;
  height?: number;
}

const BaseButton: React.FC<BaseButtonProps> = ({
  label,
  onPress,
  height,
  width,
  style,
  labelStyle,
}) => {
  const { common, fonts, layout } = useTheme();

  return (
    <TouchableOpacity
      style={[
        common.border10,
        common.backgroundBlue,
        layout.center,
        style,
        {
          width: width ?? moderateScale(201),
          height: height ?? moderateScale(60),
        },
      ]}
      onPress={onPress}>
      <Text style={[fonts.textLight, fonts.size_16, fonts.bold, labelStyle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
export default BaseButton;
