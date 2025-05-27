import { View } from 'react-native';
import { useTheme } from '@/theme';
import React, { FC, useEffect } from 'react';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import { OnboardingStackParamList } from '@/types/navigation';
import { Navigator, Pages } from '@/enums/Pages';
import useAutoNavigation from '@/hooks/onboarding/useAutoNavigation';
import { StackScreenProps } from '@react-navigation/stack';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

type LoadingScreenProps = StackScreenProps<
  OnboardingStackParamList,
  Pages.SPLASH
>;

const LoadingScreen: FC<LoadingScreenProps> = ({ navigation, route }) => {
  const { layout } = useTheme();
  const [onBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const { shouldNavigateToHome, finished } = useAutoNavigation(
    route.params?.fromReconnect,
  );

  useEffect(() => {
    if (!finished) {
      LottieSplashScreen.hide();
      return;
    }

    if (!onBoarding && !shouldNavigateToHome) {
      LottieSplashScreen.hide();
      navigation.replace(Pages.TIPS_SCREEN);
      return;
    }

    LottieSplashScreen.hide();
    navigation.replace(Navigator.APP);
  }, [onBoarding, shouldNavigateToHome, finished]);

  return <View style={[layout.fullWidth, layout.fullHeight, { flex: 1 }]} />;
};

export default LoadingScreen;
