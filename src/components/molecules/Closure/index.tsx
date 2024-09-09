import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import React from 'react';
import { View } from 'react-native';

const Closure = ({ label, value }: { label: string; value: string }) => {
  const { layout, fonts } = useTheme();
  return (
    <View style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
      <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
        {label}
      </BaseText>
      <BaseText weight={TextWeight.Bold} variant={TextVariant.H3}>
        {value}
      </BaseText>
    </View>
  );
};

export default Closure;
