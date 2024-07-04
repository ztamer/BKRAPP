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
        gutters.padding_5,
        isDashboard ? layout.row : layout.col,
        borders.rounded_16,
        backgrounds.light,
        layout.itemsCenter,
        layout.halfWidth,
        {
          height: moderateScale(70),
          //  shadowColor: '#006A7326',
        },
        styles.container,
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
const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#fff', // Ajoutez une couleur de fond si nécessaire
    shadowColor: '#003A3F', // Couleur de l'ombre
    shadowOffset: { width: 0, height: 12 }, // Décalage horizontal et vertical de l'ombre
    shadowOpacity: 0.26, // Opacité de l'ombre
    shadowRadius: 32, // Rayon de l'ombre
    elevation: 5, // Élévation (pour Android)
  },
});
export default DescribedIllustration;
