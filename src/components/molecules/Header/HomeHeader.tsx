import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isIOS, isRTL } from '@/helpers/utils';
import Animated, {
  clamp,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  CustomNotificationIcon,
  CustomSearchIcon,
} from '@/components/atoms/Icons/customIcons';
import { Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';
import { ApplicationStackParamList } from '@/types/navigation';
import { StackNavigationProp } from '@react-navigation/stack';

interface HomeHeaderProps {
  scroll?: SharedValue<number>;
  showSearchBtn?: boolean;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  scroll,
  showSearchBtn = true,
}) => {
  const stylez = useAnimatedStyle(() => {
    return (
      (scroll && {
        height: clamp(scroll.value - (isIOS ? 80 : 100), 0, 80),
      }) ||
      {}
    );
  });
  const { images, layout, gutters } = useTheme();
  const navigation =
    useNavigation<StackNavigationProp<ApplicationStackParamList>>();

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
          { backgroundColor: 'white' },
          stylez,
        ]}
      />
      <View
        style={[
          layout.flex_1,
          layout.row,
          layout.justifyBetween,
          layout.rowHCenter,
          gutters.paddingHorizontal_20,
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
            <TouchableOpacity
              onPress={() => navigation?.navigate(Pages.SEARCH_SCREEN)}
              style={{ elevation: 5 }}>
              <CustomSearchIcon
                width={moderateScale(40)}
                height={moderateScale(40)}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => navigation?.navigate(Pages.NOTIFICATION_SCREEN)}
            style={{ elevation: 5 }}>
            <CustomNotificationIcon
              width={moderateScale(40)}
              height={moderateScale(40)}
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
