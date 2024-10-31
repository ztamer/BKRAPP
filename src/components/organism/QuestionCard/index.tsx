import { View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import BaseText, {
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

interface IQuestionCardProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
}
export default function QuestionCard({
  title,
  description,
  buttonText,
  onButtonPress,
  buttonStyle,
}: IQuestionCardProps) {
  const { fonts, layout, backgrounds, gutters, borders } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <View style={[layout.flex_1, { gap: moderateScale(16) }]}>
      <View style={[layout.flex_1, { gap: moderateScale(8) }]}>
        <BaseText style={[fonts.bold, fonts.size_20]} color={'dark'}>
          {title}
        </BaseText>
        <BaseText style={[fonts.regular, fonts.size_16, { color: '#565656' }]}>
          {description}
        </BaseText>
      </View>
      <TouchableOpacity
        onPress={() => {
          onButtonPress && onButtonPress();
        }}
        style={[
          layout.center,
          gutters.paddingVertical_10,
          gutters.paddingHorizontal_16,
          borders.rounded_50,
          backgrounds.primaryLight500,
          { width: moderateScale(110) },
          buttonStyle,
          { alignSelf: !isRTL ? 'flex-start' : 'flex-end' },
        ]}>
        <BaseText
          variant={TextVariant.M}
          weight={TextWeight.Bold}
          color={'primary'}>
          {buttonText}
        </BaseText>
      </TouchableOpacity>
    </View>
  );
}
