import { useTheme } from '@/theme';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { ImageVariant } from '@/components/atoms';

interface ClauseProps {
  imageLink?: string;
  descriptiveText?: string;
  navigateToDetails?: () => void;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  imageLink,
  descriptiveText = '',
  navigateToDetails,
}) => {
  const { gutters, fonts, layout, borders, common } = useTheme();
  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        gutters.marginHorizontal_5,
        gutters.padding_5,
        layout.row,
        borders.rounded_16,
        common.backgroundWhite,
        layout.itemsCenter,
        { width: moderateScale(130), height: moderateScale(70) },
      ]}>
      <ImageVariant
        source={
          imageLink ?? require('../../../../__mocks__/images/home/BICC.png')
        }
        resizeMode={'contain'}
        style={[
          layout.z1,
          layout.flex_1,
          { width: moderateScale(40), height: moderateScale(40) },
        ]}
      />
      <Text
        numberOfLines={3}
        style={[
          fonts.textLeft,
          fonts.textDark,
          fonts.size_12,
          { width: moderateScale(70) },
        ]}>
        {descriptiveText}
      </Text>
    </TouchableOpacity>
  );
};
export default DescribedIllustration;
