import React, { useEffect, useState } from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { IMerchantType } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getMerchantCategoriesAction } from '@/store/localStore/merchantStore/action';
import { selectMerchantCategoriesList } from '@/store/localStore/merchantStore/selectors';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';
import { Dim, moderateScale } from '@/helpers/dim';
import { ArrowLineRight } from '@/components/atoms/Icons';
import { useIsFocused } from '@react-navigation/native';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import Animated, {
  Easing,
  FadeInRight,
  FadeOutRight,
} from 'react-native-reanimated';

type MerchantGroupsProps = {
  onPress: (id: IMerchantType) => void;
  withTitle?: boolean;
  style?: StyleProp<ViewStyle>[];
};
const MerchantGroupsSection = ({
  onPress,
  withTitle = true,
  style,
}: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const { images, layout, borders, gutters, fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const merchantCategories = useSelector(selectMerchantCategoriesList);
  const [merchantTypes, setMerchantTypes] = useState<
    IMerchantType[] | undefined
  >();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  useEffect(() => {
    if (!merchantCategories) {
      dispatch(getMerchantCategoriesAction());
    } else {
      setMerchantTypes(merchantCategories);
    }
  }, [merchantCategories, isFocused]);
  const handleSelectCategory = (id: IMerchantType) => {
    onPress(id);
  };

  const getMerchantImage = (type: string) => {
    switch (type) {
      case 'SCHOOL':
        return images.common.schoolsIllustration;
        break;
      case 'UNIVERSITY':
        return images.common.universitiesIllustration;
        break;
      case 'NURSERY':
        return images.common.nurseriesIllustration;
        break;
      default:
        return images.common.schoolsIllustration;
    }
  };

  return (
    <Animated.View
      style={[layout.flex_1, style]}
      entering={FadeInRight.delay(500)
        .duration(300)
        .easing(Easing.inOut(Easing.quad))}
      exiting={FadeOutRight.delay(500)
        .duration(300)
        .easing(Easing.inOut(Easing.quad))}>
      {withTitle && (
        <BaseText
          variant={TextVariant.XL}
          weight={TextWeight.Bold}
          style={{ alignSelf: !isRTL ? 'flex-start' : 'flex-end' }}
          textAlign={isRTL ? 'right' : 'left'}>
          {t('ExplorePerCategory')}
        </BaseText>
      )}
      <View
        style={{
          display: 'flex',
          flexDirection: isRTL ? 'row-reverse' : 'row',
          columnGap: moderateScale(11),
          rowGap: moderateScale(12),
          flexWrap: 'wrap',
          marginTop: 20,
        }}>
        {merchantTypes?.map(item => (
          <TouchableOpacity
            key={item.id}
            onPress={() => handleSelectCategory(item)}
            style={[
              borders.rounded_20,
              {
                width: Dim.getFullWidth() / 2 - moderateScale(26),
                height: Dim.getFullWidth() / 2 - moderateScale(26),
                backgroundColor: '#E3DAD6',
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              },
            ]}>
            <View style={[layout.flex_1, layout.justifyBetween]}>
              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  gutters.padding_10,
                  { alignItems: 'center' },
                  isRTL && { flexDirection: 'row-reverse' },
                ]}>
                <BaseText style={[fonts.size_16]} weight={TextWeight.Bold}>
                  {item?.title?.[i18next.language as 'fr' | 'ar'] ??
                    item?.title?.[Languages.AR]}
                </BaseText>
                <ArrowLineRight scaleX={isRTL ? -1 : 1} />
              </View>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'flex-end',
                  alignItems: isRTL ? 'flex-start' : 'flex-end',
                }}>
                <ImageVariant
                  source={getMerchantImage(item.key)}
                  style={{
                    objectFit: 'fill',
                    width: '100%',

                    borderBottomRightRadius: 20,
                  }}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );
};

export default MerchantGroupsSection;
