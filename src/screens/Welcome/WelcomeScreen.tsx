import React from 'react';
import { View, Text } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import useTheme from '@/theme/hooks/useTheme';
import { moderateScale } from '@/helpers/dim';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { BuisnessProcessWrapper } from '@/components/template';

type WelcomeScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.WELCOME_SCREEN
>;

const WelcomeScreen: React.FC = () => {
  const { layout, gutters, fonts, images } = useTheme();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const { t } = useTranslation(['welcome', 'common']);
  const handleButtonPress = () => {
    navigation.navigate(Pages.TIPS_SCREEN);
  };

  return (
    <BuisnessProcessWrapper
      showLogo
      showLanguageButton={false}
      showBackButton={false}>
      <View
        style={[
          layout.flex_1,
          layout.fullHeight,
          layout.center,
          gutters.marginHorizontal_10,
        ]}>
        <ImageVariant
          source={images.welcome.illustration}
          style={layout.itemsCenter}
        />
        <Text style={[fonts.size_32, fonts.textDark]}>
          {t('welcome:title')}
        </Text>
        <Text style={[fonts.size_32, fonts.primary]}>
          {t('welcome:subtitle')}
        </Text>
        <Text style={[fonts.gray200, gutters.paddingVertical_16]}>
          {t('welcome:description')}
        </Text>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={t('common:GetStarted')}
        style={gutters.marginBottom_80}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};

export default WelcomeScreen;
