import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import Animated, { Layout } from 'react-native-reanimated';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { Loader } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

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
  rightIcon?: React.ReactNode;
  type?: string | undefined;
  leftIconStyle?: StyleProp<ViewStyle>;
  rightIconStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  isLoadingWithText?: boolean;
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
  rightIcon = false,
  withShadow = false,
  type,
  leftIconStyle,
  rightIconStyle,
  isLoading = false,
  isLoadingWithText = false,
}) => {
  const { layout, backgrounds, borders, gutters, colors } = useTheme();

  const getBackgroundColor = (ButtonType: string | undefined) => {
    switch (ButtonType) {
      case 'primary':
        return backgrounds.primaryLight600;
      case 'darkPrimary':
        return backgrounds.primary;
      case 'secondary':
        return backgrounds.secondary;
      case 'primaryLight':
        return backgrounds.primaryLight500;
      default:
        return backgrounds.light;
    }
  };

  return (
    <Animated.View
      layout={Layout.springify()}
      style={[
        borders.rounded_24,
        getBackgroundColor(type),
        layout.center,
        leftIcon || rightIcon ? layout.row : layout.col,
        {
          width: width ?? moderateScale(100),
          height: height ?? moderateScale(48),
        },
        style,

        withShadow ? styles.container : {},
        (disabled || isLoading) && {
          backgroundColor: '#E6F0F1',
        },
      ]}>
      <TouchableOpacity
        disabled={disabled || isLoading}
        style={[
          borders.rounded_24,
          getBackgroundColor(type),
          layout.center,
          leftIcon || rightIcon ? layout.row : layout.col,
          {
            width: width ?? moderateScale(100),
            height: height ?? moderateScale(48),
          },
          style,

          withShadow ? styles.container : {},
          (disabled || isLoading) && {
            backgroundColor: '#E6F0F1',
          },
        ]}
        onPress={onPress}>
        {isLoading ? (
          <Loader />
        ) : (
          <View style={[layout.rowHCenter]}>
            {leftIcon && (
              <View style={[gutters.marginRight_10, leftIconStyle]}>
                {leftIcon}
              </View>
            )}
            <BaseText
              variant={TextVariant.H3}
              textAlign={'center'}
              color={light ? 'primaryLight' : 'primary'}
              style={[
                labelStyle,
                disabled && {
                  color: '#8ABABF',
                },
              ]}>
              {label}
            </BaseText>
            {rightIcon && (
              <View style={[gutters.marginLeft_10, rightIconStyle]}>
                {rightIcon}
              </View>
            )}
            {isLoadingWithText && (
              <View style={[gutters.marginLeft_10, rightIconStyle]}>
                <Loader color={light ? colors.primary : colors.primaryLight} />
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    shadowColor: '#006A73',
    shadowOffset: { width: 0, height: 28 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
  },
});

export default BaseButton;
