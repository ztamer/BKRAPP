import React from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface RangeSliderProps {
  sliderWidth: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (values: { min: number; max: number }) => void;
  label?: string;
}
const RangeSlider: React.FC<RangeSliderProps> = ({
  sliderWidth,
  min,
  max,
  step,
  onValueChange,
  label = '',
}) => {
  const { layout, fonts, gutters } = useTheme();
  const { t } = useTranslation(['filter']);

  const minValue = min ?? 0;
  const maxValue = max ?? 0;

  const position = useSharedValue(0);
  const position2 = useSharedValue(sliderWidth);
  const opacity = useSharedValue(0);
  const opacity2 = useSharedValue(0);
  const zIndex = useSharedValue(0);
  const zIndex2 = useSharedValue(0);
  const context = useSharedValue(0);
  const context2 = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      context.value = position.value;
    })
    .onUpdate(e => {
      opacity.value = 1;
      if (context.value + e.translationX < 0) {
        position.value = 0;
      } else if (context.value + e.translationX > position2.value) {
        position.value = position2.value;
        zIndex.value = 1;
        zIndex2.value = 0;
      } else {
        position.value = context.value + e.translationX;
      }
    })
    .onEnd(() => {
      opacity.value = 0;
      runOnJS(onValueChange)({
        min:
          min +
          Math.floor(position.value / (sliderWidth / ((max - min) / step))) *
            step,
        max:
          min +
          Math.floor(position2.value / (sliderWidth / ((max - min) / step))) *
            step,
      });
    });

  const pan2 = Gesture.Pan()
    .onBegin(() => {
      context2.value = position2.value;
    })
    .onUpdate(e => {
      opacity2.value = 1;
      if (context2.value + e.translationX > sliderWidth) {
        position2.value = sliderWidth;
      } else if (context2.value + e.translationX < position.value) {
        position2.value = position.value;
        zIndex.value = 0;
        zIndex2.value = 1;
      } else {
        position2.value = context2.value + e.translationX;
      }
    })
    .onEnd(() => {
      opacity2.value = 0;
      runOnJS(onValueChange)({
        min:
          min +
          Math.floor(position.value / (sliderWidth / ((max - min) / step))) *
            step,
        max:
          min +
          Math.floor(position2.value / (sliderWidth / ((max - min) / step))) *
            step,
      });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value }],
    zIndex: zIndex.value,
  }));

  const animatedStyle2 = useAnimatedStyle(() => ({
    transform: [{ translateX: position2.value }],
    zIndex: zIndex2.value,
  }));

  const sliderStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value }],
    width: position2.value - position.value,
  }));

  Animated.addWhitelistedNativeProps({ text: true });

  return (
    <View style={[{ width: sliderWidth }]}>
      <View style={[styles.sliderBack, { width: sliderWidth }]} />
      <Animated.View style={[sliderStyle, styles.sliderFront]} />
      <GestureDetector gesture={pan}>
        <Animated.View style={[animatedStyle, styles.thumb]}>
          <View style={styles.pauseIconContainer}>
            <View style={styles.pauseIcon} />
            <View style={styles.pauseIcon} />
          </View>
        </Animated.View>
      </GestureDetector>
      <GestureDetector gesture={pan2}>
        <Animated.View style={[animatedStyle2, styles.thumb]}>
          <View style={styles.pauseIconContainer}>
            <View style={styles.pauseIcon} />
            <View style={styles.pauseIcon} />
          </View>
        </Animated.View>
      </GestureDetector>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.marginTop_15,
          { width: sliderWidth },
        ]}>
        {minValue !== null && maxValue !== null && (
          <>
            <Text style={[fonts.size_16, { color: '#565656' }]}>
              {`${label ? `${label} ` : ''}${t(
                'filter:MIN',
              )}. ${minValue?.toLocaleString('en-US')}`}
            </Text>
            <Text style={[fonts.size_16, { color: '#565656' }]}>
              {`${label ? `${label} ` : ''}${t(
                'filter:MAX',
              )}. ${maxValue?.toLocaleString('en-US')}`}
            </Text>
          </>
        )}
      </View>
    </View>
  );
};

export default RangeSlider;

const styles = StyleSheet.create({
  sliderBack: {
    height: 16,
    backgroundColor: '#D1E4E6',
    borderRadius: 20,
    top: 2,
  },
  sliderFront: {
    height: 16,
    backgroundColor: '#C3D72D',
    borderRadius: 20,
    position: 'absolute',
    top: 2,
  },
  thumb: {
    top: -10,
    left: -15,
    position: 'absolute',
    backgroundColor: '#006A73',
    borderColor: '#006A73',
    borderWidth: 5,
    height: (30 * 4) / 3,
    width: (30 * 4) / 3,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#006A73',
    shadowOffset: {
      width: 20,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 50,
  },
  pauseIconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 30 / 2.1,
  },
  pauseIcon: {
    width: 30 / 8, // Pause icon width
    height: 20, // Pause icon height
    backgroundColor: '#549BA1', // Pause icon color
    borderRadius: 30 / 16, // Rounded corners for pause icon
  },
  label: {
    position: 'absolute',
    top: -40,
    bottom: 20,
    borderRadius: 5,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelText: {
    color: 'white',
    padding: 5,
    fontWeight: 'bold',
    fontSize: 16,
    width: '100%',
  },
});
