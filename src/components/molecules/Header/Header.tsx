import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  I18nManager,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import i18next from 'i18next';
import { isRTL, restartApp } from '@/helpers/utils';
import { Languages } from '@/enums/Languages';
import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';
import { ArrowPointIcon } from '@/components/atoms/Icons';

interface HeaderProps {
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showBackButton?: boolean;
}
const Header: React.FC<HeaderProps> = ({
  showLanguageButton = true,
  showLogo = true,
  showBackButton = true,
}) => {
  const { images, layout, gutters } = useTheme();
  const navigation = useNavigation();
  const [language, setLanguage] = useState<Languages>(
    i18next.language as Languages,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleLanguageUpdate = (val: string, event: any) => {
    event.persist();
    setLanguage(val as Languages);
  };
  const updateLanguage = async () => {
    if (language !== i18next.language) {
      await i18next.changeLanguage(language).then(() => {
        I18nManager.forceRTL(i18next.language === Languages.AR);
        setIsLoading(true);
        setTimeout(() => restartApp(), 100); // TODO update loader
      });
      sharedLocalStorage.set(SharedStorageKeys.Lang, language);
    }
  };
  useEffect(() => {
    void updateLanguage();
  }, [language]);

  const handleBackPress = () => {
    navigation.goBack();
  };
  return (
    <View
      style={[
        layout.fullWidth,
        layout.row,
        layout.justifyBetween,
        gutters.paddingHorizontal_16,
        gutters.paddingVertical_10,
        isRTL && layout.rowReverse,
      ]}>
      {isLoading ? (
        <View style={[layout.flex_1, layout.justifyCenter]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          {showBackButton && (
            <TouchableOpacity
              onPress={handleBackPress}
              style={[gutters.padding_10]}>
              <ArrowPointIcon
                style={[layout.rotate90 as StyleProp<ViewStyle>]}
              />
            </TouchableOpacity>
          )}
          {showLogo && (
            <ImageVariant
              source={images.logo}
              resizeMode={'contain'}
              style={[
                layout.z1,
                layout.flex_1,
                layout.itemsCenter,
                styles.topImage,
              ]}
            />
          )}
          {showLanguageButton && (
            <TouchableOpacity
              onPress={event =>
                handleLanguageUpdate(
                  i18next.language === Languages.AR
                    ? Languages.EN
                    : Languages.AR,
                  event,
                )
              }
              style={gutters.padding_10}>
              <ImageVariant
                source={images.translate}
                width={moderateScale(15)}
                height={moderateScale(10)}
              />
            </TouchableOpacity>
          )}
        </>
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
