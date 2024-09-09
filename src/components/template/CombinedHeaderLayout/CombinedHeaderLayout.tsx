import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { ModalHeader } from '@/components/molecules';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

type CombinedHeaderLayoutProp = {
  actionText: string;
  headerTextStyle?: any;
  isLoading?: any;
  handleClose: () => void;
  children?: any;
  containerStyle?: ViewStyle;
  textAlign?: 'center' | 'auto' | 'left' | 'right' | 'justify' | undefined;
  closeIconDimension?: number;
  closeIconStyle?: ViewStyle;
};
const CombinedHeaderLayout = ({
  actionText,
  isLoading,
  handleClose,
  children,
  headerTextStyle,
  containerStyle,
  textAlign,
  closeIconDimension,
  closeIconStyle,
}: CombinedHeaderLayoutProp) => {
  const { layout } = useTheme();
  return (
    <View style={containerStyle}>
      <ModalHeader
        whiteBackground
        closeIconStyle={closeIconStyle}
        closeIconDimension={closeIconDimension}
        customTitle={
          <BaseText
            variant={TextVariant.L}
            weight={TextWeight.Bold}
            textAlign={textAlign ?? 'left'}
            style={[headerTextStyle, isLoading ? layout.hide : null]}>
            {actionText}
          </BaseText>
        }
        onCustomClose={handleClose}
        title={''}
      />
      <View style={[layout.center, containerStyle]}>{children}</View>
    </View>
  );
};

export default CombinedHeaderLayout;
