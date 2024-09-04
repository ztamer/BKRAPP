import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import React, { forwardRef, ReactNode, useImperativeHandle } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface AccordionItemProps {
  isExpanded: SharedValue<boolean>;
  children: ReactNode;
  viewKey: string;
  style?: StyleProp<ViewStyle>;
  duration?: number; // style,
}

export interface AccordionRef {
  toggleAccordion: () => void;
  isOpen: boolean;
}

function AccordionItem({
  isExpanded,
  children,
  viewKey,
  style,
  duration = 500,
}: AccordionItemProps) {
  const height = useSharedValue(0);

  const derivedHeight = useDerivedValue(() =>
    withTiming(height.value * Number(isExpanded.value), {
      duration,
    }),
  );
  const bodyStyle = useAnimatedStyle(() => ({
    height: derivedHeight.value,
  }));

  return (
    <Animated.View
      key={`accordionItem_${viewKey}`}
      style={[styles.animatedView, bodyStyle]}>
      <View
        onLayout={e => {
          height.value = e.nativeEvent.layout.height;
        }}
        style={[styles.wrapper, style]}>
        {children}
      </View>
    </Animated.View>
  );
}

const Accordion = forwardRef(
  (
    {
      children,
      style,
      defaultOpen = false,
      isLoading = false,
    }: {
      children: ReactNode;
      style?: StyleProp<ViewStyle>;
      defaultOpen?: boolean;
      isLoading?: boolean;
    },
    ref,
  ) => {
    const open = useSharedValue(defaultOpen);

    const onPress = () => {
      open.value = !open.value;
    };

    useImperativeHandle(ref, () => ({
      toggleAccordion: onPress,
      isOpen: open.value,
    }));

    return (
      <AccordionItem isExpanded={open} viewKey={'Accordion'} style={style}>
        {isLoading ? <SkeletonCard /> : children}
      </AccordionItem>
    );
  },
);

export default Accordion;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
  },
  animatedView: {
    width: '100%',
    overflow: 'hidden',
  },
});
