import React from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

interface BaseButtonProps {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  width?: any;
  height?: number;
  light?: boolean;
  disabled?: boolean;
  withShadow?: boolean;
  leftIcon?: React.ReactNode;
  type?: string | undefined;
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
  leftIcon = false,
  withShadow = false,
  type,
}) => {
  const { common, layout, backgrounds, borders, gutters } = useTheme();

  console.log('disabled', disabled);

  const getBackgroundColor = (ButtonType: string | undefined) => {
    switch (ButtonType) {
      case 'primary':
        return backgrounds.primaryLight600;
      case 'darkPrimary':
        return backgrounds.primary;
      case 'secondary':
        return backgrounds.secondary;
      default:
        return backgrounds.light;
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        borders.rounded_24,
        common.borderOne,
        borders.w_1,
        getBackgroundColor(type),
        layout.center,
        style,
        leftIcon ? layout.row : layout.col,
        {
          width: width ?? moderateScale(100),
          height: height ?? moderateScale(48),
        },
        withShadow ? styles.container : {},
        disabled && common.backgroundDisabledBlue,
      ]}
      onPress={onPress}>
      {leftIcon && <View style={[gutters.marginRight_5]}>{leftIcon}</View>}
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
const styles = StyleSheet.create({
  container: {
    margin: 10,
    shadowColor: '#006A73',
    shadowOffset: { width: 0, height: 28 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 5,
  },
});
export default BaseButton;
