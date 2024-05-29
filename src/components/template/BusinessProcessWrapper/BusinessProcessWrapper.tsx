import { SafeAreaView, ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import { BaseHeader, HomeHeader } from '@/components/molecules';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';
import { GreetingSection } from '@/components/organism';
import React from 'react';

interface BusinessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showSearchBtn?: boolean;
  showBackButton?: boolean;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
}
function BusinessProcessWrapper({
  children,
  showLanguageButton,
  showLogo,
  showSearchBtn = false,
  showBackButton,
  onSearchPress,
  onNotificationPress,
}: BusinessProcessWrapperProps) {
  const { layout, gutters, backgrounds, borders } = useTheme();
  const navigation = useNavigation();
  const routeName =
    navigation.getState().routes[navigation.getState().index].name;
  return (
    <SafeAreaView style={[layout.flex_1, backgrounds.base]}>
      {routeName === Pages.HOME_SCREEN || routeName === Pages.PROFILE_SCREEN ? (
        <>
          <HomeHeader
            onNotificationPress={onNotificationPress}
            onSearchPress={onSearchPress}
            showSearchBtn={showSearchBtn}
          />
          <GreetingSection />
        </>
      ) : (
        <BaseHeader
          showLanguageButton={showLanguageButton}
          showLogo={showLogo}
          showBackButton={showBackButton}
        />
      )}
      <ScrollView
        style={[
          layout.fullHeight,
          gutters.paddingHorizontal_14,
          gutters.marginBottom_40,
          gutters.negative_marginTop_24,
          backgrounds.base,
          borders.rounded_24,
        ]}>
        <View>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
export default BusinessProcessWrapper;
