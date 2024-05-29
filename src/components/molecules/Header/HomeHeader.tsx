import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { NotificationIcon, SearchIcon } from '@/components/atoms/Icons';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';

interface HomeHeaderProps {
  showSearchBtn: boolean;
  showNotificationBtn?: boolean;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  onSearchPress,
  showSearchBtn = false,
  showNotificationBtn = true,
  onNotificationPress,
}) => {
  const { images, layout, gutters, backgrounds } = useTheme();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  return (
    <View
      style={[
        layout.fullWidth,
        layout.row,
        layout.justifyBetween,
        backgrounds.primaryLight,
        isRTL && layout.rowReverse,
      ]}>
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
