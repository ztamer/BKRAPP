import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import Header from '@/components/molecules/Header/Header';
interface BuisnessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
}
function BuisnessProcessWrapper({
  children,
  showLanguageButton,
}: BuisnessProcessWrapperProps) {
  const { layout, common, gutters } = useTheme();

  return (
    <SafeAreaView
      style={[layout.flex_1, common.backgroundWhite, common.borderNone]}>
      <Header showLanguageButton={showLanguageButton} />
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
