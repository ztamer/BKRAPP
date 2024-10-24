import { useTheme } from '@/theme';
import { Colors } from '@/types/theme/colors';
import { FC, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const RadioCircle: FC<{ checked?: boolean }> = ({ checked = false }) => {
  const { colors } = useTheme();
  const circleStyles = useCircleStyles(colors);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(opacity.value, {
        duration: 200,
        easing: Easing.out(Easing.ease),
      }),
    };
  });

  useEffect(() => {
    opacity.value = !checked ? 0 : 1;
  }, [checked]);

  return (
    <View
      style={[
        circleStyles.circleContainer,
        checked && circleStyles.circleContainerChecked,
      ]}>
      <Animated.View style={[circleStyles.innerCircle, animatedStyle]} />
    </View>
  );
};

const useCircleStyles = (colors: Colors) =>
  StyleSheet.create({
    circleContainer: {
      height: 32,
      width: 32,
      borderRadius: 50,
      borderColor: '#8ABABF',
      borderWidth: 1,
    },
    circleContainerChecked: {
      backgroundColor: colors.primaryLimeDark,
    },
    innerCircle: {
      height: 18,
      width: 18,
      borderRadius: 50,
      backgroundColor: colors.primaryLime,
      position: 'absolute',
      top: 6,
      left: 6,
    },
  });

export default RadioCircle;
