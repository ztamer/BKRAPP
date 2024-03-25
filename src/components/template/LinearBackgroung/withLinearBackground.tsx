import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { lighten } from 'polished';
import { useTheme } from '@/theme';

const withLinearBackground = <P extends Record<string, any>>(
  WrappedComponent: React.FC<P>,
) => {
  return (props: P): React.ReactElement => {
    const { colors, layout } = useTheme();
    const linearColors = [colors.primary, lighten(0.15, colors.primary)];
    return (
      <View style={layout.flex_1}>
        <LinearGradient
          style={[StyleSheet.absoluteFill]}
          angle={144}
          colors={linearColors}>
          <SafeAreaView style={layout.flex_1}>
            <WrappedComponent {...props} />
          </SafeAreaView>
        </LinearGradient>
      </View>
    );
  };
};

export default withLinearBackground;
