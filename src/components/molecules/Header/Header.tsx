import React, { useEffect, useState } from 'react';
import {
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
import { Languages } from '@/enums/Languages';
import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';
import { ArrowPointIcon } from '@/components/atoms/Icons';
import { goBack } from '@/navigators/utils';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import { useTranslation } from 'react-i18next';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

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
  const { isRTL } = useLanguageOrientation();
  const { images, layout, gutters, fonts } = useTheme();
  const { t } = useTranslation('common');
  const [language, setLanguage] = useState<Languages>(
    i18next.language as Languages,
  );
  const [, setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const handleLanguageUpdate = (val: string, event: any) => {
    event.persist();
    setLanguage(val as Languages);
  };
  const skipIntro = () => {
    setOnBoarding(true);
  };
  const updateLanguage = async () => {
    if (language !== i18next.language) {
      await i18next.changeLanguage(language);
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
      <>
        {showBackButton && (
          <TouchableOpacity onPress={goBack} style={[gutters.padding_10]}>
            <ArrowPointIcon style={[layout.rotate90 as StyleProp<ViewStyle>]} />
          </TouchableOpacity>
        )}
        {showLogo && (
          <ImageVariant
            source={images.completeLogo}
            resizeMode={'contain'}
            style={[styles.topImage]}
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
                gutters.columnGap_5,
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
            <TouchableOpacity onPress={skipIntro} style={[layout.itemsCenter]}>
              <BaseText
                variant={TextVariant.M}
                color={'primary'}
                style={[fonts.bold]}>
                {t('SKIP_INTRO')}
              </BaseText>
            </TouchableOpacity>
          )}
        </View>
      </>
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
