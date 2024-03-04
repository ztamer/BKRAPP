import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { FontColors } from '@/types/theme/fonts';

interface LabeledIconProps {
  leftIcon: React.ReactNode;
  rightLabel: string;
  underlineLabel?: boolean;
  color?: keyof FontColors;
  onPress: () => void;
}

const LabeledIcon: React.FC<LabeledIconProps> = ({
  leftIcon,
  rightLabel,
  underlineLabel = false,
  color,
  onPress,
}) => {
  const { layout, gutters, fonts } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={[layout.row, layout.center]}>
      <View style={[gutters.marginRight_5]}>{leftIcon}</View>
      <BaseText
        color={color ?? 'dark'}
        variant={TextVariant.M}
        style={[gutters.marginRight_5, underlineLabel && fonts.textUnderLine]}>
        {rightLabel}
      </BaseText>
    </TouchableOpacity>
  );
};
export default LabeledIcon;
