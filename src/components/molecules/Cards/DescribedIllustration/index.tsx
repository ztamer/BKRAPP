import { useTheme } from '@/theme';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { ImageVariant } from '@/components/atoms';

interface ClauseProps {
  imageLink?: string;
  descriptiveText?: string;
  navigateToDetails?: () => void;
  isDashboard?: boolean;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  imageLink,
  descriptiveText = '',
  navigateToDetails,
  isDashboard = false,
}) => {
  const { gutters, fonts, layout, borders, backgrounds } = useTheme();
  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        gutters.marginHorizontal_5,
        gutters.padding_5,
        isDashboard ? layout.row : layout.col,
        borders.rounded_16,
        backgrounds.light,
        layout.itemsCenter,
        {
          width: moderateScale(250),
          height: moderateScale(70),
          shadowColor: '#006A7326',
        },
      ]}>
      <ImageVariant
        source={
          imageLink ?? require('../../../../__mocks__/images/home/BICC.png')
        }
        resizeMode={'contain'}
        style={[
          layout.z1,
          layout.flex_1,
          { width: moderateScale(70), height: moderateScale(50) },
        ]}
      />
      <Text
        numberOfLines={3}
        style={[
          fonts.textLeft,
          fonts.textDark,
          fonts.size_12,
          isDashboard && { width: moderateScale(180) },
        ]}>
        {descriptiveText}
      </Text>
    </TouchableOpacity>
  );
};
export default DescribedIllustration;
