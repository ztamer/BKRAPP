'use no memo';

/* eslint-disable no-restricted-imports */

import { useCallback, useEffect, useMemo, useState } from 'react';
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

import {
  DimensionValue,
  StyleSheet,
  Text,
  TextStyle,
  View,
} from 'react-native';
import { clamp, formatNumber } from '@/helpers/utils';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Period } from '@/enums/TimeZoneUnit';
import { useTranslation } from 'react-i18next';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type Amount = {
  value: number;
  unit: Period.YEAR | Period.MONTH;
};

const BASE_MARKER_SIZE = 30; // Increased size for better visibility

export type SliderProps = {
  initialValue: number;
  minLabel?: string;
  maxLabel?: string;
  labelStyle?: TextStyle;
  max: number;
  min: number;
  onChange: (value: Amount) => void;
  width?: DimensionValue;
  pointer?: boolean;
  // displayTracker?: boolean;
  displayInterval?: boolean;
};

const Slider = ({
  min = 0,
  max = 0,
  initialValue = min,
  onChange,
  width,
  minLabel = '',
  maxLabel = '',
  pointer = false,
  displayInterval = false,
  labelStyle,
}: SliderProps) => {
  const { layout, fonts, gutters, common, borders, backgrounds } = useTheme();
  const { t } = useTranslation('process');
  const { isRTL } = useLanguageOrientation();
  let numericWidth: number;

  if (typeof width === 'number') {
    numericWidth = width;
  } else if (typeof width === 'bigint') {
    // Convert BigInt to number, though this may lose precision for very large BigInts
    numericWidth = Number(width);
  } else if (typeof width === 'string') {
    // Parse string to number if necessary
    numericWidth = parseFloat(width);
  } else {
    // Handle other cases or provide a fallback
    numericWidth = 0; // Default or fallback value
  }

  const SEGMENT_COUNT = useMemo(() => {
    return min && max ? Math.abs(max - min) + 1 : 6;
  }, [max, min]);

  const segmentWidth = useMemo(
    () => numericWidth / SEGMENT_COUNT,
    [numericWidth, SEGMENT_COUNT],
  );

  const translationX = useSharedValue(
    interpolate(
      initialValue,
      [min, max],
      [10, numericWidth - BASE_MARKER_SIZE - segmentWidth],
      Extrapolate.CLAMP,
    ),
  );
  const [currentValue, setCurrentValue] = useState(
    clamp(initialValue, min, max),
  );

  useEffect(() => {
    if (!Number.isNaN(min)) setCurrentValue(min);
  }, [min]);

  const handleChange = () => {
    'worklet';

    const newValue = interpolate(
      translationX.value,
      [0, numericWidth - BASE_MARKER_SIZE],
      [min, max],
      Extrapolate.CLAMP,
    );
    Math.round(newValue) !== currentValue &&
      runOnJS(setCurrentValue)(Math.round(newValue));
  };
  const onGestureEvent = useCallback(
    // eslint-disable-next-line react-compiler/react-compiler
    useAnimatedGestureHandler<
      PanGestureHandlerGestureEvent,
      { startX: typeof translationX.value }
    >({
      onStart: (_, ctx) => {
        ctx.startX = translationX.value;
      },
      onActive: (event, ctx) => {
        const invertedTranslation = event.translationX;
        const newX = interpolate(
          ctx.startX + invertedTranslation,
          [0, numericWidth - BASE_MARKER_SIZE],
          [0, numericWidth - BASE_MARKER_SIZE],
          Extrapolate.CLAMP,
        );
        const nearestSegment =
          Math.round(newX / segmentWidth) * segmentWidth + 7;
        translationX.value = nearestSegment;
        handleChange();
      },
      onEnd: () => {
        const newValue = interpolate(
          translationX.value,
          [0, numericWidth - BASE_MARKER_SIZE],
          [min, max],
          Extrapolate.CLAMP,
        );
        translationX.value = withSpring(
          interpolate(
            newValue,
            [min, max],
            [0, numericWidth - BASE_MARKER_SIZE],
            Extrapolate.CLAMP,
          ),
          { overshootClamping: false },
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
      numericWidth,
      segmentWidth,
    ],
  );
  const memoizedGestureHandler = useMemo(
    () => onGestureEvent,
    [onGestureEvent],
  );
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translationX.value }],
    };
  });

  const handleAmountChange = useCallback(() => {
    onChange({ unit: Period.MONTH, value: currentValue });
  }, [currentValue]);

  // Create segments for the slider track
  const renderSegments = () => {
    const segments = [
      <View
        key={1}
        style={[
          styles.segment,
          backgrounds.dark,
          {
            left: segmentWidth - BASE_MARKER_SIZE + 7,
          },
        ]}
      />,
    ];
    for (let i = 2; i <= SEGMENT_COUNT; i += 1) {
      segments.push(
        <View
          key={i}
          style={[
            styles.segment,
            backgrounds.dark,
            {
              left: segmentWidth * i - BASE_MARKER_SIZE,
            },
          ]}
        />,
      );
    }
    return segments;
  };

  return (
    <View style={{ width: '100%' }}>
      {pointer && (
        <PanGestureHandler
          onGestureEvent={memoizedGestureHandler}
          onEnded={handleAmountChange}>
          <Animated.View style={[layout.center, animatedStyle]}>
            <View
              style={[
                common.backgroundTertiaryReset10,
                borders.rounded_24,
                { width: BASE_MARKER_SIZE, height: BASE_MARKER_SIZE },
              ]}>
              <Text style={fonts.dark}>{currentValue ?? ''}</Text>
            </View>
          </Animated.View>
        </PanGestureHandler>
      )}

      {!Number.isNaN(currentValue) && (
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginBottom_20,
            isRTL && layout.rowReverse,
          ]}>
          <Text
            style={[
              { fontSize: Dim.getHorizontalDimension(32) },
              fonts.dark,
              fonts.bold,
              fonts.textLeft,
            ]}>
            {[formatNumber(currentValue), t('LOAN_DETAILS.MONTHS')].join(' ')}
          </Text>
        </View>
      )}
      <View
        style={[
          styles.SliderContainer,
          layout.flow,
          layout.justifyCenter,
          common.backgroundTertiaryReset10,
          backgrounds.primaryLight,
        ]}>
        <Animated.View
          style={[layout.absolute, styles.SliderContainer, layout.center]}
        />
        {renderSegments()}
        <PanGestureHandler
          onGestureEvent={memoizedGestureHandler}
          onEnded={handleAmountChange}>
          <Animated.View
            style={[
              styles.Marker,
              backgrounds.light,
              layout.center,
              // common.shadowPrimary,
              animatedStyle,
            ]}>
            <View style={[styles.markerCircle, backgrounds.primary]}>
              <View style={styles.pauseIconContainer}>
                <View style={styles.pauseIcon} />
                <View style={styles.pauseIcon} />
              </View>
            </View>
          </Animated.View>
        </PanGestureHandler>
      </View>
      {displayInterval && (
        <View style={[layout.row, layout.justifyBetween, gutters.marginTop_12]}>
          <Text
            style={[fonts.size_16, fonts.textLeft, labelStyle, fonts.regular]}>
            {[formatNumber(min) ?? '', minLabel].join(' ')}
          </Text>
          <Text
            style={[fonts.size_16, fonts.textLeft, labelStyle, fonts.regular]}>
            {[formatNumber(max) ?? '', maxLabel].join(' ')}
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
    width: BASE_MARKER_SIZE / 2.1,
  },
  pauseIcon: {
    width: BASE_MARKER_SIZE / 8, // Pause icon width
    height: 20, // Pause icon height
    backgroundColor: '#d0e17d', // Pause icon color
    borderRadius: BASE_MARKER_SIZE / 16, // Rounded corners for pause icon
  },
  segment: {
    position: 'absolute',
    height: moderateScale(7),
    width: moderateScale(7),
    borderRadius: 5,
    borderWidth: 1,
  },
});

export default Slider;
