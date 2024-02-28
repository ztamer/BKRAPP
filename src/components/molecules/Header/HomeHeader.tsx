import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { NotificationIcon, SearchIcon } from '@/components/atoms/Icons';

interface HomeHeaderProps {
  showSearchBtn: boolean;
  onSearchPress?: () => void;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  onSearchPress,
  showSearchBtn = false,
}) => {
  const { images, layout, gutters } = useTheme();
  const navigation = useNavigation();
  const handleBackPress = () => {
    navigation.goBack();
  };
  return (
    <View
      style={[
        layout.fullWidth,
        layout.row,
        layout.justifyBetween,
        isRTL && layout.rowReverse,
      ]}>
      <ImageVariant
        source={images.completeLogo}
        resizeMode={'contain'}
        style={[styles.topImage, gutters.marginHorizontal_20]}
      />
      <View style={layout.row}>
        {showSearchBtn && (
          <TouchableOpacity onPress={onSearchPress} style={gutters.padding_20}>
            <SearchIcon height={moderateScale(20)} width={moderateScale(20)} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={handleBackPress}
          style={[gutters.padding_20]}>
          <NotificationIcon
            height={moderateScale(20)}
            width={moderateScale(20)}
          />
        </TouchableOpacity>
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
