import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { ModalHeader } from '@/components/molecules';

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
  const { layout, fonts } = useTheme();

  return (
    <View style={[layout.flex_1]}>
      <ModalHeader
        whiteBackground
        customTitle={
          <Text
            style={[
              fonts.textLeft,
              fonts.size_20,
              fonts.bold,
              fonts.textSecondary,
              headerTextStyle,
              isLoading ? layout.hide : null,
            ]}>
            {actionText}
          </Text>
        }
        onCustomClose={handleClose}
        title={''}
      />
      <View style={[layout.center]}>{children}</View>
    </View>
  );
};

export default CombinedHeaderLayout;
