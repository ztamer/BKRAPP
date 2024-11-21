import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { FilledArrowIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import React from 'react';
import { View } from 'react-native';

const DetailsSection = ({
  isAccordionOpen,
  title,
}: {
  isAccordionOpen: boolean;
  title: string;
}) => {
  const { layout, colors } = useTheme();
  const { isRTL } = useLanguageOrientation();
  return (
    <View
      style={[
        layout.rowHCenter,
        layout.justifyBetween,
        isRTL && layout.rowReverse,
      ]}>
      <BaseText variant={TextVariant.H1}>{title}</BaseText>
      <FilledArrowIcon
        color={colors.dark}
        width={moderateScale(10)}
        height={moderateScale(10)}
        style={{
          transform: [{ rotate: !isAccordionOpen ? '180deg' : '0deg' }],
        }}
      />
    </View>
  );
};

export default DetailsSection;
