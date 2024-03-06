import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { ModalHeader } from '@/components/molecules';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

type CombinedHeaderLayoutProp = {
  actionText: string;
  headerTextStyle?: any;
  isLoading?: any;
  handleClose: () => void;
  children: any;
};
const CombinedHeaderLayout = ({
  actionText,
  isLoading,
  handleClose,
  children,
  headerTextStyle,
}: CombinedHeaderLayoutProp) => {
  const { layout } = useTheme();

  return (
    <View>
      <ModalHeader
        whiteBackground
        customTitle={
          <BaseText
            variant={TextVariant.L}
            weight={TextWeight.Bold}
            textAlign={'center'}
            style={[headerTextStyle, isLoading ? layout.hide : null]}>
            {actionText}
          </BaseText>
        }
        onCustomClose={handleClose}
        title={''}
      />
      <View style={[layout.center]}>{children}</View>
    </View>
  );
};

export default CombinedHeaderLayout;
