import { View } from 'react-native';
import { useTheme } from '@/theme';
import React, { FC, useEffect } from 'react';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import { OnboardingStackParamList } from '@/types/navigation';
import { Navigator, Pages } from '@/enums/Pages';
import useAutoNavigation from '@/hooks/onboarding/useAutoNavigation';
import { StackScreenProps } from '@react-navigation/stack';
import { useIsFocused } from '@react-navigation/native';

type LoadingScreenProps = StackScreenProps<
  OnboardingStackParamList,
  Pages.SPLASH
>;

const LoadingScreen: FC<LoadingScreenProps> = ({ navigation, route }) => {
  const { layout, gutters, backgrounds } = useTheme();
  const [onBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const { shouldNavigateToHome, finished } = useAutoNavigation(
    route.params?.fromReconnect,
  );
  const isFocused = useIsFocused();

  useEffect(() => {
    if (!finished) {
      return;
    }

    if (!onBoarding && !shouldNavigateToHome) {
      navigation.replace(Pages.TIPS_SCREEN);
      return;
    }

    navigation.replace(Navigator.APP);
  }, [onBoarding, shouldNavigateToHome, finished]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isFocused) {
        //@ts-ignore-next-line
        navigation.replace(Navigator.APP, {
          screen: Navigator.HOME,
          params: {
            screen: Pages.NO_NETWORK,
            params: {
              fromOnboarding: true,
            },
          },
        });
      }
    }, 6000);

    return () => clearTimeout(timeout);
  }, [isFocused]);

  return (
    <View
      style={[
        layout.flex_1,
        layout.center,
        backgrounds.light,
        gutters.padding_18,
      ]}
    />
  );
};

export default LoadingScreen;
