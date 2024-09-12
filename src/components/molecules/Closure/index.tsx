import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

interface ClosureProps {
  label: string;
  value: string;
  style?: {
    labelStyle?: StyleProp<ViewStyle>;
    valueStyle?: StyleProp<ViewStyle>;
  };
}

const Closure = ({ label, value, style }: ClosureProps) => {
  const { layout, fonts } = useTheme();
  return (
    <View style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
      <BaseText
        variant={TextVariant.M}
        style={[fonts.gray300, style?.labelStyle]}>
        {label}
      </BaseText>
      <BaseText
        weight={TextWeight.Bold}
        variant={TextVariant.H3}
        style={[style?.valueStyle]}>
        {value}
      </BaseText>
    </View>
  );
};

export default Closure;
