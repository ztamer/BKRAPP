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
import { useIsFocused } from '@react-navigation/native';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { useScrollY } from '@/store/ScrollContext';
import { SCREEN_HEIGHT } from '@gorhom/bottom-sheet';
import { offersListSelector } from '@/store/localStore/lookups/selectors';
import { Offers } from '@/types/schemas/lookups';

type MerchantGroupsProps = {
  onPress: (id: IMerchantType) => void;
  withTitle?: boolean;
  style?: StyleProp<ViewStyle>[];
  animateOnScroll?: boolean;
};
const MerchantGroupsSection = ({
  onPress,
  withTitle = true,
  style,
  animateOnScroll = false,
}: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const { images, layout, borders, gutters, fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const scrollY = useScrollY();

  const [merchantTypes, setMerchantTypes] = useState<
    IMerchantType[] | undefined
  >();

  const merchantCategories = useSelector(selectMerchantCategoriesList);
  const offersList: Offers | [] = useSelector(offersListSelector) ?? [];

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

  const MerchantGroupsAnimation = useAnimatedStyle(() => {
    if (!animateOnScroll) {
      return {};
    }

    const triggerScroll = offersList?.length ? SCREEN_HEIGHT * 0.28 : 0;

    const translateY = interpolate(
      scrollY.value,
      [triggerScroll - 100, triggerScroll],
      [10, 0],
      Extrapolate.CLAMP,
    );

    const rotate = interpolate(
      scrollY.value,
      [triggerScroll - 100, triggerScroll],
      [-5, 0],
      Extrapolate.CLAMP,
    );

    const opacity = interpolate(
      scrollY.value,
      [triggerScroll - 100, triggerScroll],
      [0.2, 1],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ translateY }, { rotate: `${rotate}deg` }],
      opacity,
    };
  });

  return (
    <View style={[layout.flex_1, style]}>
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
          rowGap: moderateScale(12),
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          marginTop: 20,
        }}>
        {merchantTypes?.map(item => (
          <Animated.View style={MerchantGroupsAnimation} key={item.id}>
            <TouchableOpacity
              key={item.id}
              onPress={() => handleSelectCategory(item)}
              style={[
                borders.rounded_20,
                {
                  width: Dim.getFullWidth() / 3 - moderateScale(20),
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
                  <BaseText
                    style={[
                      layout.selfCenter,
                      {
                        fontSize: moderateScale(15),
                      },
                    ]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    weight={TextWeight.Bold}>
                    {item?.title?.[i18next.language as 'fr' | 'ar'] ??
                      item?.title?.[Languages.AR]}
                  </BaseText>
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
                      height: '80%',
                      borderBottomRightRadius: 20,
                    }}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </View>
  );
};

export default MerchantGroupsSection;
