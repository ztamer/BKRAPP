import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import BaseText, {
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';

export default function ContactUs() {
  const { fonts, layout, backgrounds, gutters, borders } = useTheme();

  return (
    <View style={[layout.flex_1, layout.col, { gap: moderateScale(20) }]}>
      <Text style={[fonts.bold, fonts.size_20]}>Didn’t find your entity?</Text>
      <Text style={[fonts.regular, fonts.size_16, { color: '#565656' }]}>
        Reach out to us and we&apos;ll work out a solution for the entity you
        have in mind.
      </Text>

      <TouchableOpacity
        onPress={() => {}}
        style={[
          layout.center,
          gutters.paddingVertical_10,
          gutters.paddingHorizontal_16,
          gutters.marginHorizontal_5,
          borders.rounded_50,
          backgrounds.primaryLight500,
          { width: moderateScale(130) },
          { height: moderateScale(48) },
        ]}>
        <BaseText
          variant={TextVariant.M}
          weight={TextWeight.Bold}
          color={'primary'}>
          Contact Us
        </BaseText>
      </TouchableOpacity>
    </View>
  );
}
