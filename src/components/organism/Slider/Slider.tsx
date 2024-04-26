import React, { useCallback, useMemo, useState } from 'react';
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import Animated, {
  Extrapolate,
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { StyleSheet, Text, View } from 'react-native';
import { TestIDs } from '@/enums/TestIDs';
import { clamp, isRTL } from '@/helpers/utils';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Period } from '@/enums/TimeZoneUnit';

type Amount = {
  value: number;
  unit: Period.YEAR | Period.MONTH;
};

const BASE_MARKER_SIZE = 10;

export type SliderProps = {
  initialValue: number;
  label?: string;
  max: number;
  min: number;
  onChange: (value: Amount) => void;
  width?: number;
  pointer?: boolean;
  displayTracker?: boolean;
  displayInterval?: boolean;
};

const Slider = ({
  min,
  max,
  initialValue = min,
  onChange,
  width = 300,
  label = '',
  pointer = false,
  displayInterval = false,
  displayTracker = true,
}: SliderProps) => {
  const { layout, fonts, gutters, common, borders, backgrounds } = useTheme();
  const translationX = useSharedValue(
    interpolate(
      initialValue,
      [min, max],
      [0, width - BASE_MARKER_SIZE],
      Extrapolate.CLAMP,
    ),
  );
  const directionFactor = isRTL ? -1 : 1;
  const [currentValue, setCurrentValue] = useState(
    clamp(initialValue, min, max),
  );
  const handleChange = () => {
    'worklet';

    const newValue = interpolate(
      translationX.value,
      [0, width - BASE_MARKER_SIZE],
      [min, max],
      Extrapolate.CLAMP,
    );
    Math.round(newValue) !== currentValue &&
      runOnJS(setCurrentValue)(Math.round(newValue));
  };
  const onGestureEvent = useCallback(
    useAnimatedGestureHandler<
      PanGestureHandlerGestureEvent,
      { startX: typeof translationX.value }
    >({
      onStart: (_, ctx) => {
        ctx.startX = translationX.value;
      },
      onActive: (event, ctx) => {
        const invertedTranslation = isRTL
          ? -event.translationX
          : event.translationX;
        translationX.value = interpolate(
          ctx.startX + invertedTranslation,
          [0, width - BASE_MARKER_SIZE],
          [0, width - BASE_MARKER_SIZE],
          Extrapolate.CLAMP,
        );
        handleChange();
      },
      onEnd: () => {
        const newValue = interpolate(
          translationX.value,
          [0, width - BASE_MARKER_SIZE], // subtract marker width
          [min, max],
          Extrapolate.CLAMP,
        );
        translationX.value = withSpring(
          interpolate(
            newValue,
            [min, max],
            [0, width - BASE_MARKER_SIZE], // subtract marker width
            Extrapolate.CLAMP,
          ),
          { overshootClamping: true },
        );
      },
    }),
    [
      currentValue,
      max,
      min,
      onChange,
      BASE_MARKER_SIZE,
      translationX.value,
      width,
    ],
  );
  const memoizedGestureHandler = useMemo(
    () => onGestureEvent,
    [onGestureEvent],
  );
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: directionFactor * translationX.value }],
    };
  });
  const animatedBadgeStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX:
            directionFactor *
            (translationX.value - (width - BASE_MARKER_SIZE) / 2),
        },
      ],
    };
  });
  const trackStyle = useAnimatedStyle(() => {
    const trackWidth = interpolate(
      translationX.value,
      [0, width],
      [BASE_MARKER_SIZE, width + BASE_MARKER_SIZE / 2],
      Extrapolate.CLAMP,
    );

    return {
      width: trackWidth,
    };
  });
  const handleAmountChange = useCallback(() => {
    onChange({ unit: Period.MONTH, value: currentValue });
  }, [currentValue]);
  return (
    <View style={{ width }} testID={TestIDs.SLIDER_CONTAINER}>
      {pointer && (
        <PanGestureHandler
          onGestureEvent={memoizedGestureHandler}
          onEnded={handleAmountChange}>
          <Animated.View style={[layout.center, animatedBadgeStyle]}>
            <View
              style={[
                common.backgroundTertiaryReset10,
                borders.rounded_24,
                gutters.marginVertical_5,
                { width: moderateScale(20), height: moderateScale(20) },
              ]}>
              <Text style={fonts.dark}>{currentValue}</Text>
            </View>
          </Animated.View>
        </PanGestureHandler>
      )}
      {displayTracker && (
        <Text
          testID={TestIDs.SLIDER_TRACKER}
          style={[
            fonts.textLeft,
            fonts.bold,
            fonts.size_18,
            gutters.marginVertical_16,
            fonts.dark,
          ]}>
          {`${currentValue} ${Period.MONTH}`}
        </Text>
      )}
      <View
        style={[
          styles.SliderContainer,
          layout.flow,
          layout.justifyCenter,
          common.backgroundTertiaryReset10,
          { width },
        ]}>
        <Animated.View
          style={[
            layout.absolute,
            styles.SliderContainer,
            backgrounds.primary,
            trackStyle,
          ]}
        />
        <PanGestureHandler
          onGestureEvent={memoizedGestureHandler}
          onEnded={handleAmountChange}>
          <Animated.View
            style={[
              styles.Marker,
              backgrounds.light,
              layout.center,
              common.shadowPrimary,
              animatedStyle,
            ]}>
            <View style={[styles.markerCircle, backgrounds.primary]} />
          </Animated.View>
        </PanGestureHandler>
      </View>
      {displayInterval && (
        <View style={[layout.row, layout.justifyBetween, gutters.marginTop_12]}>
          <Text style={[fonts.size_10, fonts.textLeft]}>
            {[min, label].join(' ')}
          </Text>
          <Text style={[fonts.size_10, fonts.textLeft]}>
            {[max, label].join(' ')}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  SliderContainer: {
    height: (BASE_MARKER_SIZE * 2) / 3,
    borderRadius: BASE_MARKER_SIZE / 3,
  },
  Marker: {
    height: BASE_MARKER_SIZE,
    width: BASE_MARKER_SIZE,
    borderRadius: BASE_MARKER_SIZE / 2,
  },
  markerCircle: {
    height: (BASE_MARKER_SIZE * 4) / 3,
    width: (BASE_MARKER_SIZE * 4) / 3,
    borderRadius: 20,
  },
});

export default Slider;
