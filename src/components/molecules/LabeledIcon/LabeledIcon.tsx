import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

interface LabeledIconProps {
  leftIcon: React.ReactNode;
  rightLabel: string;
  underlineLabel?: boolean;
}

const LabeledIcon: React.FC<LabeledIconProps> = ({
  leftIcon,
  rightLabel,
  underlineLabel = false,
}) => {
  const { layout, gutters, fonts } = useTheme();
  return (
    <View style={[layout.row, layout.center]}>
      <View style={[gutters.marginRight_5]}>{leftIcon}</View>
      <BaseText
        variant={TextVariant.M}
        style={[gutters.marginRight_5, underlineLabel && fonts.textUnderLine]}>
        {rightLabel}
      </BaseText>
    </View>
  );
};
export default LabeledIcon;
