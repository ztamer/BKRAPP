import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import { BaseHeader } from '@/components/molecules';

interface BuisnessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showBackButton?: boolean;
}
function BuisnessProcessWrapper({
  children,
  showLanguageButton,
  showLogo,
  showBackButton,
}: BuisnessProcessWrapperProps) {
  const { layout, common, gutters } = useTheme();

  return (
    <SafeAreaView
      style={[layout.flex_1, common.backgroundWhite, common.borderNone]}>
      <BaseHeader
        showLanguageButton={showLanguageButton}
        showLogo={showLogo}
        showBackButton={showBackButton}
      />
      <View
        style={[
          layout.itemsCenter,
          layout.fullHeight,
          gutters.paddingHorizontal_24,
        ]}>
        {children}
      </View>
    </SafeAreaView>
  );
}
export default BuisnessProcessWrapper;
