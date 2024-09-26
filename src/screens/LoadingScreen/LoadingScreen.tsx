import { View } from 'react-native';
import { useTheme } from '@/theme';
import { FC, useEffect } from 'react';
import { StorageKeys } from '@/enums/StorageKeys';
import { useMMKVBoolean } from 'react-native-mmkv';
import { OnboardingStackParamList } from '@/types/navigation';
import { Navigator, Pages } from '@/enums/Pages';
import useAutoNavigation from '@/hooks/useAutoNavigation';
import { StackScreenProps } from '@react-navigation/stack';

type LoadingScreenProps = StackScreenProps<
  OnboardingStackParamList,
  Pages.SPLASH
>;

const LoadingScreen: FC<LoadingScreenProps> = ({ navigation }) => {
  const { layout, backgrounds } = useTheme();
  const [onBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);
  const { shouldNavigateToHome } = useAutoNavigation();

  useEffect(() => {
    if (onBoarding) {
      if (shouldNavigateToHome) {
        navigation.navigate(Navigator.APP);
      }
    } else {
      navigation.navigate(Pages.TIPS_SCREEN);
    }
  }, [onBoarding, shouldNavigateToHome]);

  return <View style={[layout.flex_1, layout.center, backgrounds.light]} />;
};

export default LoadingScreen;
