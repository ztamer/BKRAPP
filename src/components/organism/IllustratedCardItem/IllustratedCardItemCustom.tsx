import React from 'react';
import { View, ImageSourcePropType, ViewStyle, StyleProp } from 'react-native';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import RenderHTML from 'react-native-render-html';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { formatNumber } from '@/helpers/utils';

interface IllustratedCardItemProps {
  title: string;
  description: string;
  showNumbering?: boolean;
  withIllustration?: boolean;
  withBadge?: boolean;
  illustrationPath?: ImageSourcePropType;
  index?: number;
  viewContainerStyle?: StyleProp<ViewStyle>;
  badgeText?: string;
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
  badgeText,
  textVariant = TextVariant.H3,
}) => {
  const { images, layout, gutters, borders, backgrounds } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <View
      style={[
        gutters.rowGap_5,
        borders.rounded_8,
        viewContainerStyle,
        isHorizontal ? layout.row : layout.col,
        isHorizontal ? gutters.columnGap_10 : layout.col,
        isHorizontal ? layout.itemsStart : layout.itemsCenter,
        gutters.marginBottom_10,
      ]}>
      <View>
        {withIllustration && (
          <ImageVariant
            source={illustrationPath ?? images.defaultImage}
            resizeMode={'cover'}
            style={[
              layout.itemsCenter,
              borders.rounded_20,
              {
                height: moderateScale(imgHeight || 110),
                width: Dim.getHorizontalDimension(imgWidth || 340),
              },
            ]}
          />
        )}
      </View>
      <View
        style={[
          layout.fullWidth,
          isHorizontal ? layout.width75 : layout.fullWidth,
          isRTL && layout.rowReverse,
          gutters.marginVertical_10,
        ]}>
        <View
          style={[
            withBadge ? layout.row : layout.col,
            withBadge ? gutters.columnGap_5 : gutters.rowGap_5,
            layout.wrap,
            gutters.paddingBottom_5,
            withBadge && layout.itemsEnd,
          ]}>
          <BaseText
            variant={textVariant}
            weight={TextWeight.Bold}
            style={[
              withBadge && gutters.marginBottom_10,
              { fontSize: moderateScale(16) },
            ]}>
            {showNumbering ? `${formatNumber(index + 1)}. ` : ''} {title}
          </BaseText>
          {withBadge && (
            <View
              style={[
                borders.rounded_20,
                backgrounds.primary,
                gutters.paddingHorizontal_12,
                gutters.paddingVertical_5,
                gutters.marginTop_10,
                gutters.marginBottom_10,
              ]}>
              <BaseText variant={TextVariant.M} color={'primaryLime'}>
                {badgeText}
              </BaseText>
            </View>
          )}
          <RenderHTML
            source={{ html: description }}
            contentWidth={Dim.getFullWidth()}
            baseStyle={{
              color: '#565656',
              fontSize: moderateScale(15),
              textAlign: isRTL ? 'right' : 'justify',
              lineHeight: 21,
              fontFamily: 'IBMPlexSans-Regular',
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default IllustratedCardItem;
