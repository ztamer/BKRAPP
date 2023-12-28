import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BackIcon } from '@/theme/assets/svg';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import i18next from 'i18next';

interface HeaderProps {
  showLanguageButton?: boolean;
}
const Header: React.FC<HeaderProps> = ({ showLanguageButton = true }) => {
  const { images, layout, gutters } = useTheme();
  const navigation = useNavigation();

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleLanguageUpdate = (lang: 'ar' | 'en') => {
    void i18next.changeLanguage(lang);
  };

  return (
    <View
      style={[
        layout.fullWidth,
        layout.row,
        layout.justifyBetween,
        gutters.paddingHorizontal_16,
        gutters.paddingVertical_10,
        i18next.language === 'ar' && layout.rowReverse,
      ]}>
      <TouchableOpacity onPress={handleBackPress} style={[gutters.padding_10]}>
        <BackIcon
          style={[
            i18next.language === 'ar' && { transform: [{ rotate: '180deg' }] },
          ]}
        />
      </TouchableOpacity>
      <ImageVariant
        source={images.logo}
        resizeMode={'contain'}
        style={[layout.z1, layout.flex_1, layout.itemsCenter, styles.topImage]}
      />
      {showLanguageButton && (
        <TouchableOpacity
          onPress={() =>
            handleLanguageUpdate(i18next.language === 'ar' ? 'en' : 'ar')
          }
          style={gutters.padding_10}>
          <ImageVariant
            source={images.translate}
            width={moderateScale(15)}
            height={moderateScale(10)}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  topImage: {
    height: moderateScale(53),
    width: moderateScale(91),
    resizeMode: 'contain',
  },
});

export default Header;
