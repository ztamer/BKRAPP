import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useTheme } from '@/theme';

const Loader = () => {
  const { layout, colors } = useTheme();

  return (
    <View style={[layout.flex_1, layout.center]}>
      <ActivityIndicator size={'small'} color={colors.primaryLimeDark} />
    </View>
  );
};

export default Loader;
