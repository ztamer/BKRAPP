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
import LottieView from 'lottie-react-native';

type LoadingScreenProps = StackScreenProps<
  OnboardingStackParamList,
  Pages.SPLASH
>;

const LoadingScreen: FC<LoadingScreenProps> = ({ navigation, route }) => {
  const { layout, images } = useTheme();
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
    }, 3000);

    return () => clearTimeout(timeout);
  }, [isFocused]);

  return (
    <View style={[layout.fullWidth, layout.fullHeight, { flex: 1 }]}>
      <LottieView
        autoPlay
        source={images.animations.splashvideo}
        style={{ width: '100%', height: '100%', flex: 1 }}
        speed={1}
        resizeMode={'cover'}
      />
    </View>
  );
};

export default LoadingScreen;
