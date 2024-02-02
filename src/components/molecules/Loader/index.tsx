import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useTheme } from '@/theme';

const Loader = () => {
  const { layout, fonts, gutters } = useTheme();

  return (
    <View style={[layout.flex_1, layout.center]}>
      <ActivityIndicator size={'large'} color={'#007BFF'} />
      <Text style={[fonts.size_16, gutters.marginTop_10]}>Loading...</Text>
    </View>
  );
};

export default Loader;
