import { useTheme } from '@/theme';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { ImageVariant } from '@/components/atoms';
import { APIS } from '@/config/endPoints';
import { ImageResult } from '@/types/schemas/merchant';
import { SkeltonCard } from '@/components/atoms/Skeleton/SkeltonCard';
import { isRTL } from '@/helpers/utils';

interface ClauseProps {
  navigateToDetails?: () => void;
  isDashboard?: boolean;
  item?: any;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  navigateToDetails,
  isDashboard = false,
  item,
}) => {
  const [logoData, setLogoData] = useState<ImageResult | null>(null);
  const [loadingLogo, setLoadingLogo] = useState(false);
  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);

  useEffect(() => {
    if (item && item?.merchant?.logo !== null) {
      const fetchLogo = async () => {
        try {
          setLoadingLogo(true);
          const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
          const response = await fetch(
            `${endpoint}/${item?.merchant?.logo as string}`,
          );
          if (response.status === 200) {
            const result: ImageResult = await response.json();
            setLogoData(result);
          }
        } catch (error) {
          console.error('Error fetching image data:', error);
        } finally {
          setLoadingLogo(false);
        }
      };
      fetchLogo();
    }
  }, [item]);

  const Logo = () => {
    if (logoData && !errorLoadingLogo) {
      if (loadingLogo) {
        return (
          <SkeltonCard
            height={moderateScale(48)}
            width={moderateScale(40)}
            style={{
              borderRadius: 8,
            }}
          />
        );
      }
      return (
        <Image
          source={{ uri: `data:image/png;base64,${logoData.content}` }}
          style={[styles.image, borders.rounded_8]}
          onError={e => {
            console.error('Error loading image:', e);
            setErrorLoadingLogo(true);
          }}
          resizeMode={'contain'}
        />
      );
    }
    return (
      <ImageVariant
        source={require('@/__mocks__/images/home/BIS.png')}
        style={[styles.image, borders.rounded_8]}
      />
    );
  };

  const { gutters, fonts, layout, borders, backgrounds } = useTheme();
  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        gutters.marginRight_20,
        isDashboard ? gutters.padding_5 : gutters.padding_14,
        isDashboard ? layout.row : layout.col,
        gutters.marginBottom_20,
        borders.rounded_16,
        backgrounds.light,
        layout.itemsCenter,
        styles.container,
        gutters.gap_20,
        gutters.rowGap_5,
        {
          height: moderateScale(96),
          width: moderateScale(250),
        },
      ]}>
      <View
        style={[
          layout.flex_1,
          layout.justifyCenter,
          {
            alignItems: 'center',
          },
        ]}>
        {Logo()}
      </View>
      <View style={isDashboard && { flex: 2, width: moderateScale(180) }}>
        <Text
          numberOfLines={3}
          style={[fonts.textLeft, fonts.textDark, fonts.size_16, fonts.bold]}>
          {isRTL ? item?.displayNameAr : item?.displayNameEn}
        </Text>
        {isDashboard && (
          <Text numberOfLines={3} style={[fonts.gray200, fonts.size_14]}>
            American International School in Egypt
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 }, // Décalage horizontal et vertical de l'ombre
    shadowOpacity: 0.26, // Opacité de l'ombre
    shadowRadius: 32, // Rayon de l'ombre
    elevation: 3,
  },
  image: {
    width: moderateScale(48),
    height: moderateScale(48),
  },
});

export default DescribedIllustration;
