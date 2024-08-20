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
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import i18next from 'i18next';
import { isRTL, restartApp } from '@/helpers/utils';
import { Languages } from '@/enums/Languages';
import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';
import { ArrowPointIcon } from '@/components/atoms/Icons';
import { goBack } from '@/navigators/utils';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { TipsScreenNavigationProp } from '@/screens/Tips/TipsScreen';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';

interface HeaderProps {
  showLanguageButton?: boolean;
  showSkipIntro?: boolean;
  showLogo?: boolean;
  showBackButton?: boolean;
}
const Header: React.FC<HeaderProps> = ({
  showLanguageButton = true,
  showLogo = true,
  showBackButton = true,
  showSkipIntro = false,
}) => {
  const navigation = useNavigation<TipsScreenNavigationProp>();
  const { images, layout, gutters, fonts } = useTheme();
  const [language, setLanguage] = useState<Languages>(
    i18next.language as Languages,
  );
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_onBoarding, setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleLanguageUpdate = (val: string, event: any) => {
    event.persist();
    setLanguage(val as Languages);
  };

  const skipIntro = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0, // Set the index to  0 to start at the first screen in the BottomTabNavigator
        routes: [{ name: 'Home' }], // Specify the route name for the Home screen
      }),
    );
    setOnBoarding(true);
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
            <TouchableOpacity onPress={goBack} style={[gutters.padding_10]}>
              <ArrowPointIcon
                style={[layout.rotate90 as StyleProp<ViewStyle>]}
              />
            </TouchableOpacity>
          )}
          {showLogo && (
            <ImageVariant
              source={images.completeLogo}
              resizeMode={'contain'}
              style={[styles.topImage, gutters.marginHorizontal_10]}
            />
          )}
          <View style={[layout.row, layout.center, gutters.columnGap_5]}>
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
                style={[
                  gutters.padding_10,
                  layout.row,
                  gutters.columnGap_10,
                  layout.itemsCenter,
                ]}>
                <BaseText
                  variant={TextVariant.M}
                  color={'primary'}
                  style={[fonts.bold]}>
                  {i18next.language === Languages.AR ? Languages.EN : 'عربي'}
                </BaseText>
                <ImageVariant
                  source={images.translate}
                  width={moderateScale(15)}
                  height={moderateScale(10)}
                />
              </TouchableOpacity>
            )}
            {showSkipIntro && (
              <TouchableOpacity
                onPress={skipIntro}
                style={[layout.itemsCenter]}>
                <BaseText
                  variant={TextVariant.M}
                  color={'primary'}
                  style={[fonts.bold]}>
                  Skip Intro
                </BaseText>
              </TouchableOpacity>
            )}
          </View>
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
