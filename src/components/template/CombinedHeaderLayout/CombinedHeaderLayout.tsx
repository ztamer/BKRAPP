import React from 'react';
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { ModalHeader } from '@/components/molecules';
import { BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';

type CombinedHeaderLayoutProp = {
  actionText: string;
  headerTextStyle?: StyleProp<TextStyle>;
  isLoading?: any;
  handleClose: () => void;
  children?: any;
  containerStyle?: ViewStyle;
  textAlign?: 'center' | 'auto' | 'left' | 'right' | 'justify' | undefined;
  closeIconDimension?: number;
  closeIconStyle?: ViewStyle;
  customModalHeaderStyle?: ViewStyle[];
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
  customModalHeaderStyle,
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
              isLoading ? layout.hide : null,
              { fontSize: moderateScale(24) },
              headerTextStyle,
            ]}>
            {actionText}
          </BaseText>
        }
        onCustomClose={handleClose}
        customStyle={customModalHeaderStyle}
        title={''}
      />
      <View style={[layout.center, containerStyle]}>{children}</View>
    </View>
  );
};

export default CombinedHeaderLayout;
