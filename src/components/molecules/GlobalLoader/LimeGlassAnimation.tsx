import React from 'react';
import { View } from 'react-native';

import { moderateScale } from '@/helpers/dim';

import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';

export const LimeGlassAnimation = ({
  withBackdrop = true,
}: {
  withBackdrop?: boolean;
}) => {
  const { images, layout } = useTheme();

  return (
    <View
      style={[
        layout.fullHeight,
        layout.center,
        withBackdrop && { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
      ]}>
      <LottieView
        autoPlay
        source={images.animations.wobblingLemon}
        style={{ width: moderateScale(200), height: moderateScale(100) }}
        speed={1.5}
      />
    </View>
  );
};

export default LimeGlassAnimation;
