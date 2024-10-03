import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import { BaseHeader, HomeHeader } from '@/components/molecules';
import { GreetingSection } from '@/components/organism';
import React, { forwardRef } from 'react';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { isIOS } from '@/helpers/utils';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/reanimated2/component/ScrollView';

interface BusinessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showSearchBtn?: boolean;
  showBackButton?: boolean;
  isHomeScreen?: boolean;
  withGreeting?: boolean;
  isProfileScreen?: boolean;
}
const BusinessProcessWrapper = forwardRef<
  AnimatedScrollView,
  BusinessProcessWrapperProps
>(
  (
    {
      children,
      showLanguageButton,
      showLogo,
      showSearchBtn = false,
      showBackButton,
      isHomeScreen = false,
      withGreeting = false,
      isProfileScreen = false,
    },
    ref,
  ) => {
    const { layout, gutters, backgrounds } = useTheme();
    const translationY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler(event => {
      translationY.value = event.contentOffset.y;
    });

    const renderHeader = (showGreetingHeader: boolean) => {
      if (showGreetingHeader) {
        return (
          <>
            <HomeHeader showSearchBtn={showSearchBtn} scroll={translationY} />
            <GreetingSection
              isHomeScreen={isHomeScreen}
              isProfileScreen={isProfileScreen}
            />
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
      <SafeAreaView
        style={{
          flex: 1,
          overflow: 'hidden',
          backgroundColor: isHomeScreen ? '#C3D72D' : '#E3DAD6',
        }}>
        <View style={[layout.flex_1, backgrounds.base]}>
          {renderHeader(withGreeting)}
          <Animated.ScrollView
            ref={ref}
            onScroll={scrollHandler}
            showsVerticalScrollIndicator={false}
            style={[
              layout.fullHeight,
              layout.absolute,
              layout.top0,
              layout.right0,
              layout.left0,
              isHomeScreen && isIOS
                ? gutters.paddingTop_180
                : gutters.paddingTop_160,
              gutters.paddingBottom_40,
              gutters.negative_marginTop_5,
            ]}>
            <View>{children}</View>
          </Animated.ScrollView>
        </View>
      </SafeAreaView>
    );
  },
);

export default BusinessProcessWrapper;
