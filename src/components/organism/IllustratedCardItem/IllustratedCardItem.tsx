import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import React from 'react';
import {
  ImageSourcePropType,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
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
  badgeText?: string;
  isHorizontal?: boolean;
  imgHeight?: number;
  imgWidth?: number;
  textVariant?: TextVariant;
  textAlign?: 'left' | 'right' | 'justify';
  htmlStyle?: StyleProp<ViewStyle>;
  htmlMargin?: number;
  titleStyle?: StyleProp<TextStyle>;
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
  textAlign,
  htmlStyle,
  htmlMargin = 20,
  titleStyle = {},
}) => {
  const { images, layout, gutters, colors, borders, backgrounds } = useTheme();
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
      <View style={isRTL && { flexDirection: 'row-reverse' }}>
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
        ]}>
        <View
          style={[
            withBadge ? layout.row : layout.col,
            withBadge ? gutters.columnGap_5 : gutters.rowGap_5,
            layout.wrap,
            gutters.paddingBottom_5,
            withBadge && layout.itemsEnd,
            isRTL && layout.rowReverse,
          ]}>
          <BaseText
            variant={textVariant}
            weight={TextWeight.Bold}
            style={[withBadge && gutters.marginBottom_10, titleStyle]}>
            {showNumbering ? `${index + 1}. ` : ''}
            {title}
          </BaseText>
          {withBadge && (
            <View
              style={[
                borders.rounded_20,
                backgrounds.primary,
                gutters.paddingHorizontal_12,
                gutters.paddingVertical_3,
                gutters.marginTop_10,
                gutters.marginBottom_12,
              ]}>
              <BaseText
                variant={TextVariant.S}
                color={'primaryLime'}
                weight={TextWeight.Medium}>
                {badgeText}
              </BaseText>
            </View>
          )}
          <View style={htmlStyle}>
            <RenderHTML
              source={{ html: description }}
              contentWidth={Dim.getFullWidth()}
              baseStyle={{
                color: colors.gray500,
                fontSize: moderateScale(15),
                lineHeight: 21,
                fontFamily: 'IBMPlexSans-Regular',
                textAlign,
                marginHorizontal: htmlMargin,
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default IllustratedCardItem;
