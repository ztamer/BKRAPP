import React from 'react';
import { View, Image, SafeAreaView } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types/navigation';
import useTheme from '@/theme/hooks/useTheme';
import { moderateScale } from '@/helpers/dim';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';

type WelcomeScreenNavigationProp = StackNavigationProp<
  OnboardingStackParamList,
  Pages.WELCOME_SCREEN
>;

const WelcomeScreen: React.FC = () => {
  const { layout, gutters, images, backgrounds } = useTheme();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const { t } = useTranslation(['welcome', 'common']);
  const handleButtonPress = () => {
    navigation.navigate(Pages.TIPS_SCREEN);
  };

  return (
    <SafeAreaView
      style={[
        layout.center,
        layout.fullWidth,
        layout.fullHeight,
        backgrounds.primary,
      ]}>
      <Image source={images.completeLogoLight} />
      <BaseButton
        onPress={handleButtonPress}
        label={t('common:GetStarted')}
        style={gutters.marginVertical_80}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </SafeAreaView>
  );
};

export default WelcomeScreen;
