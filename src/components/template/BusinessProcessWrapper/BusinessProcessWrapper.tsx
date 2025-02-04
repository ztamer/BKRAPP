import { RefreshControlProps, SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { JSXElementConstructor, ReactElement, ReactNode } from 'react';
import { BaseHeader, HomeHeader } from '@/components/molecules';
import { GreetingSection } from '@/components/organism';
import React, { forwardRef } from 'react';
import Animated, { useAnimatedScrollHandler } from 'react-native-reanimated';
import { isIOS } from '@/helpers/utils';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/reanimated2/component/ScrollView';
import { useScrollY } from '@/store/ScrollContext';

interface BusinessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showSearchBtn?: boolean;
  showBackButton?: boolean;
  isHomeScreen?: boolean;
  withGreeting?: boolean;
  isProfileScreen?: boolean;
  refreshControl?: ReactElement<
    RefreshControlProps,
    string | JSXElementConstructor<any>
  >;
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
      refreshControl,
    },
    ref,
  ) => {
    const { layout, gutters, backgrounds } = useTheme();
    const scrollY = useScrollY();

    const scrollHandler = useAnimatedScrollHandler(event => {
      // eslint-disable-next-line react-compiler/react-compiler
      scrollY.value = event.contentOffset.y;
    });

    const renderHeader = (showGreetingHeader: boolean) => {
      if (showGreetingHeader) {
        return (
          <>
            <HomeHeader showSearchBtn={showSearchBtn} scroll={scrollY} />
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
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            refreshControl={refreshControl}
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
