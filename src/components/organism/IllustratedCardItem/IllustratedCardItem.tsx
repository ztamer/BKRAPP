import React from 'react';
import { View, ImageSourcePropType, ViewStyle, StyleProp } from 'react-native';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import RenderHTML from 'react-native-render-html';

interface IllustratedCardItemProps {
  title: string;
  description: string;
  showNumbering?: boolean;
  withIllustration?: boolean;
  withBadge?: boolean;
  illustrationPath?: ImageSourcePropType;
  index?: number;
  viewContainerStyle?: StyleProp<ViewStyle>;
  isHorizontal?: boolean;
  imgHeight?: number;
  imgWidth?: number;
  textVariant?: TextVariant;
}

const IllustratedCardItem: React.FC<IllustratedCardItemProps> = ({
  title,
  description,
  showNumbering = false,
  withIllustration = false,
  withBadge = false,
  illustrationPath = null,
  isHorizontal = false,
  index = 0,
  viewContainerStyle,
  imgHeight,
  imgWidth,
  textVariant = TextVariant.H3,
}) => {
  const { images, layout, gutters, borders } = useTheme();

  return (
    <View
      style={[
        gutters.marginHorizontal_5,
        gutters.rowGap_5,
        borders.rounded_8,
        viewContainerStyle,
        isHorizontal ? layout.row : layout.col,
        isHorizontal ? gutters.columnGap_10 : layout.col,
        layout.itemsCenter,
      ]}>
      <View>
        {withIllustration && (
          <ImageVariant
            source={illustrationPath ?? images.defaultImage}
            resizeMode={'cover'}
            style={[
              layout.itemsCenter,
              borders.rounded_20,
              gutters.marginVertical_20,
              {
                height: moderateScale(imgHeight || 110),
                width: moderateScale(imgWidth || 350),
              },
            ]}
          />
        )}
      </View>
      <View
        style={[
          layout.fullWidth,
          isHorizontal ? layout.width70 : layout.fullWidth,
        ]}>
        <View
          style={[
            withBadge ? layout.row : layout.col,
            withBadge ? gutters.columnGap_5 : gutters.columnGap_0,
            layout.wrap,
          ]}>
          <BaseText
            variant={textVariant}
            weight={TextWeight.Bold}
            style={[gutters.marginBottom_10]}>
            {showNumbering ? `${index + 1}. ` : ''} {title}
          </BaseText>

          <RenderHTML source={{ html: description }} />
        </View>
      </View>
    </View>
  );
};

export default IllustratedCardItem;
