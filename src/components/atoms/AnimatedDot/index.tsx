import React from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';

type AnimatedDotProps = {
  index: number;
  style: ViewStyle;
  progress: Animated.SharedValue<number>;
  scaleDots: boolean;
  testID?: string;
};
function AnimatedDot({
  index,
  style,
  progress,
  scaleDots,
  testID,
}: AnimatedDotProps) {
  const animatedStyles = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [index - 1, index, index + 1],
      [0.2, 1, 0.2],
      Extrapolate.CLAMP,
    );
    const width = interpolate(
      progress.value,
      [index - 3, index - 2, index, index + 1, index + 2],
      [5, 11, 17, 11, 5],
    );
    return {
      opacity,
      width,
      backgroundColor: '#004',
      transform: [
        {
          scale: scaleDots ? interpolate(opacity, [0.25, 1], [0.5, 1]) : 1,
        },
      ],
    };
  });
  return (
    <Animated.View
      testID={testID}
      key={`onboarding-pagination-dot-${index}`}
      style={[style, animatedStyles]}
    />
  );
}

export default AnimatedDot;
