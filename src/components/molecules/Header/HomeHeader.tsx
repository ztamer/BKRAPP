import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import Animated, {
  clamp,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  CustomNotificationIcon,
  CustomSearchIcon,
} from '@/components/atoms/Icons/customIcons';

interface HomeHeaderProps {
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  scroll?: SharedValue<number>;
  showSearchBtn?: boolean;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  onSearchPress,
  onNotificationPress,
  scroll,
  showSearchBtn = true,
}) => {
  const stylez = useAnimatedStyle(() => {
    return (
      (scroll && {
        height: clamp(scroll.value - 150, 0, 80),
      }) ||
      {}
    );
  });
  const { images, layout, gutters, backgrounds } = useTheme();
  return (
    <View
      style={[
        layout.fullWidth,
        layout.absolute,
        layout.top0,
        layout.right0,
        layout.left0,
        isRTL && layout.rowReverse,
        { height: moderateScale(70), zIndex: 2 },
      ]}>
      <Animated.View
        style={[
          layout.absolute,
          layout.fullWidth,
          layout.bottom0,
          backgrounds.light,
          stylez,
        ]}
      />
      <View
        style={[
          layout.flex_1,
          layout.row,
          layout.justifyBetween,
          layout.rowHCenter,
          gutters.paddingHorizontal_14,
        ]}>
        <View style={[{ flex: 0.7 }]}>
          <ImageVariant
            source={images.completeLogo}
            resizeMode={'contain'}
            style={[styles.topImage]}
          />
        </View>

        <View
          style={[
            layout.row,
            layout.justifyEnd,
            gutters.columnGap_12,
            { flex: 0.3 },
          ]}>
          {showSearchBtn && (
            <TouchableOpacity onPress={onSearchPress} style={{ elevation: 5 }}>
              <CustomSearchIcon
                width={moderateScale(48)}
                height={moderateScale(48)}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={onNotificationPress}
            style={{ elevation: 5 }}>
            <CustomNotificationIcon
              width={moderateScale(48)}
              height={moderateScale(48)}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topImage: {
    height: moderateScale(60),
    width: moderateScale(95),
    resizeMode: 'contain',
  },
});

export default HomeHeader;
