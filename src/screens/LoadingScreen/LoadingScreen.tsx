import { View } from 'react-native';
import { useTheme } from '@/theme';
import React, { FC, useEffect, useState } from 'react';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import { OnboardingStackParamList } from '@/types/navigation';
import { Navigator, Pages } from '@/enums/Pages';
import useAutoNavigation from '@/hooks/onboarding/useAutoNavigation';
import { StackScreenProps } from '@react-navigation/stack';
import useTimeout from '@/hooks/useTimeout';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

type LoadingScreenProps = StackScreenProps<
  OnboardingStackParamList,
  Pages.SPLASH
>;

const LoadingScreen: FC<LoadingScreenProps> = ({ navigation }) => {
  const { layout, gutters, backgrounds } = useTheme();
  const [onBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);

  const { shouldNavigateToHome, finished } = useAutoNavigation();
  const setTimeout = useTimeout();

  const [loading, setLoading] = useState(false);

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
    setTimeout(() => {
      setLoading(true);
    }, 3000);
  }, []);

  return (
    <View
      style={[
        layout.flex_1,
        layout.center,
        backgrounds.light,
        gutters.padding_18,
      ]}>
      {loading && (
        <>
          <BaseText variant={TextVariant.H1} color={'primary'}>
            Loading...
          </BaseText>
          <SkeletonCard style={{ marginTop: 10, width: 150, height: 15 }} />
        </>
      )}
    </View>
  );
};

export default LoadingScreen;
