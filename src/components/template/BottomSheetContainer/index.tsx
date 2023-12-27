import React, { useCallback, useMemo } from 'react';
import {
  BottomSheetBackdropProps,
  BottomSheetHandleProps,
  BottomSheetModal,
  BottomSheetModalProvider,
  useBottomSheet,
  useBottomSheetDynamicSnapPoints,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';

import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  StyleProp,
  TouchableOpacity,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { BottomSheetModalProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetModal/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';

interface BottomSheetContainerParams extends BottomSheetModalProps {
  handleContentLayout?: ViewProps['onLayout'];
  name: string;
  children: React.ReactNode;
  snapPoints: (string | number)[];
  index?: number;
  disableDrop?: boolean;
  disablePanDownToClose?: boolean;
  enableDismissOnClose?: boolean;
  handleChange?: (index: number) => void;
  onAnimate?: (fromIndex: number, toIndex: number) => void;
  indicatorStyle?: StyleProp<ViewStyle>;
  handleStyle?: StyleProp<ViewStyle>;
  handleComponent?: React.FC<BottomSheetHandleProps>;
  enableAnimatedSnaps?: boolean;
}

export const CustomBackdrop = ({
  animatedIndex,
  style,
  name,
  modal,
}: BottomSheetBackdropProps & {
  name?: string;
  modal?: boolean;
}) => {
  // animated variables
  const { layout, common } = useTheme();
  const { dismiss } = useBottomSheetModal();
  const { forceClose } = useBottomSheet();

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      animatedIndex.value,
      [-1, -0.5, 0],
      [0, 0.25, 0.5],
      Extrapolate.CLAMP,
    ),
  }));

  // styles
  const containerStyle = useMemo(
    () => [style, common.borderSecondaryReset, containerAnimatedStyle],
    [style, containerAnimatedStyle],
  );

  return (
    <Animated.View style={containerStyle}>
      <TouchableOpacity
        style={layout.flex_1}
        onPress={() => {
          modal ? forceClose() : dismiss(name);
        }}
      />
    </Animated.View>
  );
};

const BottomSheetContainer = React.forwardRef<
  BottomSheetModal,
  BottomSheetContainerParams
>((props, ref) => {
  const { common } = useTheme();
  const { top } = useSafeAreaInsets();
  // variables
  const snapPoints = useMemo(() => props.snapPoints, [props.snapPoints]);

  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  // callbacks
  const handleSheetChanges = useCallback(
    (index: number) => {
      !!props.handleChange && props.handleChange(index);
    },
    [props],
  );

  const childrenWithProps = React.Children.map(props.children, child => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, {
        handleContentLayout,
      });
    }
    return child;
  });

  // renders

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        ref={ref}
        stackBehavior={props.stackBehavior}
        enablePanDownToClose={!props.disablePanDownToClose}
        index={props.index}
        name={props.name}
        snapPoints={
          props.enableAnimatedSnaps ? animatedSnapPoints.value : snapPoints
        }
        onAnimate={props.onAnimate}
        handleHeight={
          props.enableAnimatedSnaps ? animatedHandleHeight : props.handleHeight
        }
        handleIndicatorStyle={props.indicatorStyle}
        keyboardBehavior={'interactive'}
        keyboardBlurBehavior={'restore'}
        android_keyboardInputMode={'adjustResize'}
        topInset={top}
        backgroundStyle={common.backgroundWhite}
        backdropComponent={
          (!props.disableDrop &&
            (p => CustomBackdrop({ name: props.name, ...p }))) ||
          null
        }
        onChange={handleSheetChanges}
        handleStyle={props.handleStyle}
        handleComponent={props.handleComponent}
        enableDismissOnClose={props.enableDismissOnClose}
        enableContentPanningGesture={props.enableContentPanningGesture ?? true}
        onDismiss={props.onDismiss}
        {...(props.enableAnimatedSnaps && {
          contentHeight: animatedContentHeight,
        })}>
        {props.enableAnimatedSnaps ? childrenWithProps : props.children}
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
});
export default BottomSheetContainer;
