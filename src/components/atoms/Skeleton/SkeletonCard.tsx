import { useInfinityAnimate } from '@/hooks/useInfinityAnimate';
import { FC } from 'react';
import {
  Animated,
  DimensionValue,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';

export type SkeltonProps = {
  width?: DimensionValue;
  height?: DimensionValue;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export const SkeletonCard: FC<SkeltonProps> = ({ style, ...props }) => {
  const { styles, animatedStyles } = useSkeletonStyle(props);
  return (
    <Animated.View
      style={[styles.container, animatedStyles.container, style]}
    />
  );
};

export const useSkeletonStyle = (props: SkeltonProps) => {
  const { width = '100%', height = 64, color = 'rgb(229 231 235)' } = props;

  // utils
  const [animatedOpacity] = useInfinityAnimate({
    fromValue: 0.2,
    toValue: 1,
    duration: 800,
  });

  // styles
  return {
    styles: StyleSheet.create({
      container: {
        width,
        height,
        backgroundColor: color,
        borderRadius: 12,
      },
    }),
    animatedStyles: {
      container: { opacity: animatedOpacity },
    },
  };
};
