import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { NotificationIcon, SearchIcon } from '@/components/atoms/Icons';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import Animated, {
  clamp,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

interface HomeHeaderProps {
  showSearchBtn: boolean;
  showNotificationBtn?: boolean;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  scroll?: SharedValue<number>;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  onSearchPress,
  showSearchBtn = false,
  showNotificationBtn = true,
  onNotificationPress,
  scroll,
}) => {
  const stylez = useAnimatedStyle(() => {
    return (
      (scroll && {
        height: clamp(scroll.value - 100, 0, 80),
      }) ||
      {}
    );
  });
  const { images, layout, gutters, backgrounds } = useTheme();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  return (
    <View
      style={[
        layout.fullWidth,
        layout.absolute,
        layout.top0,
        layout.right0,
        layout.left0,
        layout.row,
        layout.justifyBetween,
        isRTL && layout.rowReverse,
        { height: 70, zIndex: 2 },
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
      <ImageVariant
        source={images.completeLogo}
        resizeMode={'contain'}
        style={[styles.topImage, gutters.marginHorizontal_10]}
      />
      <View style={layout.row}>
        {showSearchBtn && showNotificationBtn && (
          <TouchableOpacity onPress={onSearchPress} style={gutters.padding_20}>
            <SearchIcon height={moderateScale(20)} width={moderateScale(20)} />
          </TouchableOpacity>
        )}
        {isUserAuthenticated && (
          <TouchableOpacity
            onPress={onNotificationPress}
            style={[gutters.padding_20]}>
            <NotificationIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
            />
          </TouchableOpacity>
        )}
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
