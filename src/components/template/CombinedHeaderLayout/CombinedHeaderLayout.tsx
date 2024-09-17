import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { ModalHeader } from '@/components/molecules';
import { BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';

type CombinedHeaderLayoutProp = {
  actionText: string;
  headerTextStyle?: ViewStyle;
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
            weight={TextWeight.Bold}
            textAlign={textAlign ?? 'left'}
            style={[
              headerTextStyle,
              isLoading ? layout.hide : null,
              { fontSize: moderateScale(24) },
            ]}>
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
