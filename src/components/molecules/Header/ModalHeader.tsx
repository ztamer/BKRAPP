import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import {
  BottomSheetHandleProps,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';
import { Dim } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { CloseIcon } from '@/components/atoms/Icons';
import { TestIDs } from '@/enums/TestIDs';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

type ModalHeaderProps = Partial<BottomSheetHandleProps> & {
  title: string;
  whiteBackground?: boolean;
  customTitle?: React.ReactElement | null;
  onCustomClose?: () => void;
  closeIconStyle?: ViewStyle | ViewStyle[];
  closeIconDimension?: number;
};
const ModalHeader = ({
  title,
  whiteBackground,
  customTitle,
  closeIconStyle,
  onCustomClose,
  closeIconDimension,
}: ModalHeaderProps) => {
  const { layout, common, gutters } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  return (
    <View
      testID={TestIDs.MODAL_HEADER_COMPONENT}
      style={[
        layout.rowHCenter,
        !whiteBackground && common.backgroundTertiaryReset10,
        styles.container,
        gutters.paddingHorizontal_20,
        gutters.marginBottom_20,
      ]}>
      <TouchableOpacity
        style={[
          styles.closeIcon,
          layout.absolute,
          layout.center,
          closeIconStyle,
        ]}
        hitSlop={{ top: 30, bottom: 20, left: 20, right: 30 }}
        onPress={onCustomClose ?? dismissAll}
        testID={TestIDs.CLOSE_ICON}>
        <CloseIcon
          height={closeIconDimension ?? Dim.getDimension(20)}
          width={closeIconDimension ?? Dim.getDimension(20)}
        />
      </TouchableOpacity>
      <View style={[styles.textContainer]}>
        {customTitle || (
          <BaseText variant={TextVariant.H2} textAlign={'center'}>
            {title}
          </BaseText>
        )}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    minHeight: Dim.getDimension(40),
  },
  textContainer: {
    width: Dim.getHorizontalDimension(316),
  },
  closeIcon: {
    width: Dim.getDimension(32),
    right: Dim.getHorizontalDimension(10),
    top: Dim.getDimension(15),
  },
});
export default ModalHeader;
