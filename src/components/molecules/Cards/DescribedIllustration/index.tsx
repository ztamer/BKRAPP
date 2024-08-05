import { useTheme } from '@/theme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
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
        isDashboard ? gutters.padding_5 : gutters.padding_14,
        isDashboard ? layout.row : layout.col,
        borders.rounded_16,
        backgrounds.light,
        layout.itemsCenter,
        styles.container,
        gutters.gap_20,
        gutters.rowGap_5,
      ]}>
      <ImageVariant
        source={
          imageLink ?? require('../../../../__mocks__/images/home/BICC.png')
        }
        resizeMode={'contain'}
        style={[
          layout.z1,
          { width: moderateScale(70), height: moderateScale(50) },
        ]}
      />
      <Text
        numberOfLines={3}
        style={[
          fonts.textLeft,
          fonts.textDark,
          fonts.size_12,
          fonts.bold,
          isDashboard && { width: moderateScale(180) },
        ]}>
        {descriptiveText}
      </Text>
      {!isDashboard && (
        <Text
          numberOfLines={3}
          style={[fonts.alignCenter, fonts.gray200, fonts.size_12]}>
          American International School in Egypt
        </Text>
      )}
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#fff',
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 }, // Décalage horizontal et vertical de l'ombre
    shadowOpacity: 0.26, // Opacité de l'ombre
    shadowRadius: 32, // Rayon de l'ombre
    elevation: 5, // Élévation (pour Android)
  },
});

export default DescribedIllustration;
