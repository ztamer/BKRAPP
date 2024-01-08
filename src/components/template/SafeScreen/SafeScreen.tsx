import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';

function SafeScreen({ children }: PropsWithChildren) {
  const { layout, common } = useTheme();

  return (
    <SafeAreaView style={[layout.flex_1, common.backgroundWhite]}>
      <View style={[layout.itemsCenter, layout.fullHeight]}>{children}</View>
    </SafeAreaView>
  );
}

export default SafeScreen;
