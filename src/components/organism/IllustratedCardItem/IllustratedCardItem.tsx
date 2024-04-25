import React from 'react';
import { View, ImageSourcePropType, ViewStyle, StyleProp } from 'react-native';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

interface IllustratedCardItemProps {
  title: string;
  description: string;
  showNumbering?: boolean;
  withIllustration?: boolean;
  illustrationPath?: ImageSourcePropType;
  index?: number;
  viewContainerStyle?: StyleProp<ViewStyle>;
}

const IllustratedCardItem: React.FC<IllustratedCardItemProps> = ({
  title,
  description,
  showNumbering = false,
  withIllustration = false,
  illustrationPath = null,
  index = 0,
  viewContainerStyle,
}) => {
  const { images, layout, gutters, borders } = useTheme();

  return (
    <View
      style={[
        gutters.marginHorizontal_5,
        gutters.rowGap_5,
        borders.rounded_8,
        viewContainerStyle,
      ]}>
      {withIllustration && (
        <ImageVariant
          source={illustrationPath ?? images.defaultImage}
          resizeMode={'cover'}
          style={[
            layout.itemsCenter,
            borders.rounded_20,
            gutters.marginVertical_20,
            { height: moderateScale(110), width: moderateScale(300) },
          ]}
        />
      )}
      <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
        {showNumbering ? `${index + 1}. ` : ''} {title}
      </BaseText>
      <BaseText variant={TextVariant.M}>{description}</BaseText>
    </View>
  );
};

export default IllustratedCardItem;
