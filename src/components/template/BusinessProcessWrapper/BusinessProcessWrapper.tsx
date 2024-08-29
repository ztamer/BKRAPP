import { View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import { BaseHeader, HomeHeader } from '@/components/molecules';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';
import { GreetingSection } from '@/components/organism';
import React from 'react';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { isIOS } from '@/helpers/utils';

interface BusinessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showSearchBtn?: boolean;
  showBackButton?: boolean;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  isHomeScreen?: boolean;
}
function BusinessProcessWrapper({
  children,
  showLanguageButton,
  showLogo,
  showSearchBtn = false,
  showBackButton,
  onSearchPress,
  onNotificationPress,
  isHomeScreen = false,
}: BusinessProcessWrapperProps) {
  const translationY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler(event => {
    translationY.value = event.contentOffset.y;
  });
  const { layout, gutters, backgrounds } = useTheme();
  const navigation = useNavigation();
  const routeName =
    navigation?.getState?.()?.routes?.[navigation?.getState?.()?.index ?? 0]
      ?.name ?? '';
  const renderHeader = () => {
    if (routeName === Pages.HOME_SCREEN) {
      return (
        <>
          <HomeHeader
            onNotificationPress={onNotificationPress}
            onSearchPress={onSearchPress}
            scroll={translationY}
          />
          <GreetingSection />
        </>
      );
    }
    if (routeName === Pages.PROFILE_SCREEN) {
      return (
        <>
          <HomeHeader
            onNotificationPress={onNotificationPress}
            onSearchPress={onSearchPress}
            showSearchBtn={showSearchBtn}
            scroll={translationY}
          />
          <GreetingSection isHomeScreen={false} isProfileScreen />
        </>
      );
    }
    return (
      <BaseHeader
        showLanguageButton={showLanguageButton}
        showLogo={showLogo}
        showBackButton={showBackButton}
      />
    );
  };
  return (
    <View style={[layout.flex_1, backgrounds.base]}>
      {renderHeader()}
      <Animated.ScrollView
        onScroll={scrollHandler}
        style={[
          layout.fullHeight,
          layout.absolute,
          layout.top0,
          layout.right0,
          layout.left0,
          gutters.paddingTop_160,
          gutters.paddingBottom_40,
          isHomeScreen && isIOS
            ? gutters.negative_marginTop_80
            : gutters.negative_marginTop_20,
        ]}>
        <View>{children}</View>
      </Animated.ScrollView>
    </View>
  );
}
export default BusinessProcessWrapper;
