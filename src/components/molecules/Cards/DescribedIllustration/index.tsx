import { useTheme } from '@/theme';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { ImageVariant } from '@/components/atoms';

interface ClauseProps {
  imageLink?: string;
  descriptiveText: string;
  navigateToDetails?: () => void;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  imageLink,
  descriptiveText,
  navigateToDetails,
}) => {
  const { gutters, fonts, layout, borders, common } = useTheme();
  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        gutters.marginHorizontal_10,
        gutters.padding_5,
        layout.row,
        borders.rounded_18,
        common.backgroundTertiaryReset10,
        { width: moderateScale(115), height: moderateScale(50) },
      ]}>
      <ImageVariant
        source={
          imageLink ?? require('../../../../__mocks__/images/home/BICC.png')
        }
        resizeMode={'contain'}
        style={[
          layout.z1,
          layout.flex_1,
          layout.itemsCenter,
          { width: moderateScale(40), height: moderateScale(40) },
        ]}
      />
      <Text
        style={[
          fonts.textLeft,
          fonts.textDark,
          fonts.size_14,
          { width: moderateScale(70) },
        ]}>
        {descriptiveText}
      </Text>
    </TouchableOpacity>
  );
};
export default DescribedIllustration;
