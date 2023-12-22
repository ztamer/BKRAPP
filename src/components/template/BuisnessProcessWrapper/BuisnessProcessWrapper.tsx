import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { PropsWithChildren } from 'react';
import Header from '@/components/molecules/Header/Header';

function BuisnessProcessWrapper({ children }: PropsWithChildren) {
  const { layout, common, gutters } = useTheme();

  return (
    <SafeAreaView
      style={[layout.flex_1, common.backgroundWhite, common.borderNone]}>
      <Header />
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
