import { BaseText, ImageVariant } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { APIS } from '@/config/endPoints';
import { Dim, moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { ImageResult } from '@/types/schemas/merchant';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export enum Direction {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal',
}

interface ClauseProps {
  navigateToDetails?: () => void;
  // fullName?: boolean;
  item?: any;
}
const HorizontalIllustration: React.FC<ClauseProps> = ({
  navigateToDetails,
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
          <SkeletonCard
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

  const { fonts, layout, borders, backgrounds, gutters } = useTheme();
  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        {
          elevation: 7,
          maxWidth: Dim.getFullWidth() / 2 - 26,
          maxHeight: Dim.getFullWidth() / 2 - 26,
          height: Dim.getFullWidth() / 2 - 26,
          flex: 1,
        },
        styles.container,
        borders.rounded_16,
        backgrounds.light,
        layout.colHCenter,
        layout.center,
        layout.justifyBetween,
        gutters.padding_16,
        gutters.marginHorizontal_5,
      ]}>
      <View
        style={[
          {
            flex: 0.5,
          },
        ]}>
        {Logo()}
      </View>
      <View
        style={[
          {
            flex: 0.5,
            justifyContent: 'flex-start',
          },
        ]}>
        <BaseText
          numberOfLines={2}
          style={[
            fonts.textLeft,
            fonts.textDark,
            fonts.size_16,
            fonts.bold,
            fonts.alignCenter,
            {
              fontWeight: '700',
            },
          ]}>
          {isRTL ? item?.displayNameAr : item?.displayNameEn}
        </BaseText>
        <BaseText
          numberOfLines={1}
          ellipsizeMode={'tail'}
          style={[
            fonts.regular,
            fonts.gray500,
            fonts.size_14,
            fonts.alignCenter,
            { fontWeight: '400' },
          ]}>
          {isRTL ? item?.branchNameAr : item?.branchNameEn}
        </BaseText>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 2 }, // Décalage horizontal et vertical de l'ombre
    shadowOpacity: 0.02, // Opacité de l'ombre
    shadowRadius: 10, // Rayon de l'ombre
  },

  image: {
    width: moderateScale(48),
    height: moderateScale(48),
  },
});

export default HorizontalIllustration;
