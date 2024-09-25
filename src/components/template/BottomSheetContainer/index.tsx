import React, { useCallback, useMemo } from 'react';
import {
  BottomSheetBackdropProps,
  BottomSheetHandleProps,
  BottomSheetModal,
  BottomSheetModalProvider,
  useBottomSheet,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';

import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { StyleProp, TouchableOpacity, ViewStyle } from 'react-native';
import { BottomSheetModalProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetModal/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { Portal } from '@gorhom/portal';

interface BottomSheetContainerParams extends BottomSheetModalProps {
  name: string;
  children: React.ReactNode;
  snapPoints: (string | number)[];
  index?: number;
  disableDrop?: boolean;
  backDropColor?: string;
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
  modalBackground,
}: BottomSheetBackdropProps & {
  animatedIndex: SharedValue<number>;
  style?: StyleProp<ViewStyle>;
  name?: string;
  modal?: boolean;
  modalBackground?: string;
}) => {
  const { layout, common } = useTheme();
  const { dismiss } = useBottomSheetModal();
  const { forceClose } = useBottomSheet();
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      animatedIndex.value,
      [-1, -0.5, 0],
      [0, 0.25, 0.5],
      Extrapolation.CLAMP,
    ),
    backgroundColor: modalBackground ?? 'rgba(128, 128, 128, 1 )',
  }));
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
  const { backgrounds, borders } = useTheme();
  const { top } = useSafeAreaInsets();
  const tabBarHeight = 50; // Adjust this value based on your actual tab bar height
  const totalTopInset = top + tabBarHeight;
  // variables
  const snapPoints = useMemo(() => props.snapPoints, [props.snapPoints]);

  // callbacks
  const handleSheetChanges = useCallback(
    (index: number) => {
      !!props.handleChange && props.handleChange(index);
    },
    [props],
  );
  return (
    <Portal>
      <BottomSheetModalProvider>
        <BottomSheetModal
          ref={ref}
          stackBehavior={props.stackBehavior}
          enablePanDownToClose={!props.disablePanDownToClose}
          index={props.index}
          name={props.name}
          snapPoints={snapPoints}
          onAnimate={props.onAnimate}
          handleHeight={props.handleHeight}
          handleIndicatorStyle={{
            backgroundColor: '#DEEBED',
            ...(props.indicatorStyle && {
              ...(props.indicatorStyle as object),
            }),
          }}
          keyboardBehavior={'interactive'}
          keyboardBlurBehavior={'restore'}
          android_keyboardInputMode={'adjustResize'}
          topInset={totalTopInset}
          enableDynamicSizing={props.enableAnimatedSnaps}
          backgroundStyle={[backgrounds.base, borders.rounded_40]}
          backdropComponent={
            (!props.disableDrop &&
              (p =>
                CustomBackdrop({
                  name: props.name,
                  modalBackground: props.backDropColor,
                  ...p,
                }))) ||
            null
          }
          onChange={handleSheetChanges}
          handleStyle={props.handleStyle}
          handleComponent={props.handleComponent}
          enableDismissOnClose={props.enableDismissOnClose}
          enableContentPanningGesture={
            props.enableContentPanningGesture ?? true
          }
          onDismiss={props.onDismiss}>
          {props.children}
        </BottomSheetModal>
      </BottomSheetModalProvider>
    </Portal>
  );
});
export default BottomSheetContainer;
