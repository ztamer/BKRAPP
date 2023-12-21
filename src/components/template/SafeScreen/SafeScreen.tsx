import { SafeAreaView, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';

function SafeScreen({ children }: PropsWithChildren) {
  const { layout, navigationTheme, images } = useTheme();

  return (
    <SafeAreaView
      style={[
        layout.flex_1,
        { backgroundColor: navigationTheme.colors.background },
      ]}>
      <ImageVariant
        source={images.logo}
        style={[layout.fullWidth, layout.z1, layout.absolute, styles.topImage]}
      />
      <View style={[layout.itemsCenter, layout.fullHeight]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topImage: {
    height: 100,
    resizeMode: 'contain',
    top: 10,
    left: '5%',
  },
});

export default SafeScreen;
