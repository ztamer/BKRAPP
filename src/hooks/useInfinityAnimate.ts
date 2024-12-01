import { useCallback, useEffect, useRef } from 'react';
import { Animated, Easing, EasingFunction } from 'react-native';

export type UseInfinityAnimateArgs = {
  fromValue: number;
  toValue: number;
  duration: number;
  delay?: number;
  useNativeDriver?: boolean;
  easing?: EasingFunction;
};

export type UseInfinityAnimateReturnType = [
  Animated.Value,
  Animated.CompositeAnimation | null,
];

export const useInfinityAnimate = (
  args: UseInfinityAnimateArgs,
): UseInfinityAnimateReturnType => {
  const {
    fromValue,
    toValue,
    duration,
    delay,
    useNativeDriver = true,
    easing = Easing.ease,
  } = args;

  // refs
  const valueRef = useRef(new Animated.Value(fromValue));
  const animRef = useRef<Animated.CompositeAnimation | null>(null);

  // actions
  const handleAnimate = useCallback(() => {
    const baseTimingArgs = {
      duration,
      delay,
      useNativeDriver,
      easing,
    };
    animRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(valueRef.current, {
          toValue,
          ...baseTimingArgs,
        }),
        Animated.timing(valueRef.current, {
          toValue: fromValue,
          ...baseTimingArgs,
        }),
      ]),
    );
    animRef.current.start();
  }, [duration, delay, useNativeDriver, easing, fromValue, toValue]);

  const clearAnimation = useCallback(() => {
    animRef.current?.reset();
  }, []);

  // listeners
  useEffect(() => {
    handleAnimate();
    return clearAnimation;
  }, [clearAnimation, handleAnimate]);

  // result
  // eslint-disable-next-line react-compiler/react-compiler
  return [valueRef.current, animRef?.current];
};
