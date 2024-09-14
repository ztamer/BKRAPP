import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { ColorValue } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useTheme } from '@/theme';
import { WithLinearBackground } from '@/components/template';

const LoadingScreen = () => {
  const { layout, fonts, colors } = useTheme();
  // State to track loading status

  return (
    <View style={[layout.flex_1, layout.center]}>
      <ActivityIndicator size={'large'} color={colors.light as ColorValue} />
      <Text style={[fonts.textLight]}>loading...</Text>
    </View>
  );
};

export default WithLinearBackground(LoadingScreen);
