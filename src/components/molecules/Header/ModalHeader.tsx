import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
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
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type ModalHeaderProps = Partial<BottomSheetHandleProps> & {
  title: string;
  whiteBackground?: boolean;
  customTitle?: React.ReactElement | null;
  onCustomClose?: () => void;
  closeIconStyle?: ViewStyle | ViewStyle[];
  closeIconDimension?: number;
  customStyle?: ViewStyle[];
};

const ModalHeader = ({
  title,
  whiteBackground,
  customTitle,
  closeIconStyle,
  onCustomClose,
  closeIconDimension,
  customStyle,
}: ModalHeaderProps) => {
  const { layout, common, gutters } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  const { isRTL } = useLanguageOrientation();

  return (
    <View
      testID={TestIDs.MODAL_HEADER_COMPONENT}
      style={[
        layout.rowHCenter,
        !whiteBackground && common.backgroundTertiaryReset10,
        gutters.paddingHorizontal_20,
        layout.justifyBetween,
        gutters.marginBottom_20,
        isRTL ? layout.rowReverse : null,
        customStyle,
      ]}>
      <View>
        {customTitle || (
          <BaseText variant={TextVariant.H2} textAlign={'center'}>
            {title}
          </BaseText>
        )}
      </View>
      <TouchableOpacity
        style={[layout.center, closeIconStyle]}
        hitSlop={{ top: 30, bottom: 20, left: 20, right: 30 }}
        onPress={onCustomClose ?? dismissAll}
        testID={TestIDs.CLOSE_ICON}>
        <CloseIcon
          height={closeIconDimension ?? Dim.getDimension(20)}
          width={closeIconDimension ?? Dim.getDimension(20)}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ModalHeader;
