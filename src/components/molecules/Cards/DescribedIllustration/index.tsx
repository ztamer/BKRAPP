import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { APIS } from '@/config/endPoints';
import { Dim, moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { ImageResult } from '@/types/schemas/merchant';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';

export enum Direction {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal',
}

interface ClauseProps {
  navigateToDetails?: () => void;
  // fullName?: boolean;
  direction: Direction;
  item?: any;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  navigateToDetails,
  direction,
  item,
}) => {
  const { fonts, layout, borders, backgrounds, gutters } = useTheme();

  const [logoData, setLogoData] = useState<ImageResult | null>(null);
  const [loadingLogo, setLoadingLogo] = useState(false);
  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);

  const isHorizontal = direction === Direction.HORIZONTAL;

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
        <FastImage
          source={{
            uri: `data:image/png;base64,${logoData.content}`,
            priority: FastImage.priority.normal,
          }}
          style={[styles.image, borders.rounded_8]}
          onError={() => {
            console.error(
              'Error loading image: ',
              item.merchant.logo as string,
            );
            setErrorLoadingLogo(true);
          }}
          resizeMode={FastImage.resizeMode.contain}
        />
      );
    }
    return (
      <FastImage
        source={require('@/__mocks__/images/home/BIS.png')}
        style={[styles.image, borders.rounded_8]}
      />
    );
  };

  return (
    <TouchableOpacity
      onPress={navigateToDetails}
      style={[
        styles.container,
        borders.rounded_16,
        backgrounds.light,
        gutters.marginLeft_5,
        gutters.paddingHorizontal_10,
        isHorizontal ? styles.containerHorizontal : styles.containerVertical,
        { elevation: 7 },
      ]}>
      <View
        style={[
          layout.flex_1,
          { alignItems: 'center' },
          isHorizontal && {
            flexDirection: 'row',
          },
          !isHorizontal && {
            justifyContent: 'center',
            gap: 16,
          },
        ]}>
        <View style={[layout.flex_1, layout.justifyCenter]}>{Logo()}</View>
        <View
          style={{
            flex: 2,
            alignItems: isHorizontal ? 'flex-start' : 'center',
          }}>
          <Text
            numberOfLines={3}
            style={[
              fonts.textLeft,
              fonts.textDark,
              fonts.size_16,
              fonts.bold,
              isHorizontal && {
                textAlign: 'left',
              },
            ]}>
            {isRTL ? item?.displayNameAr : item?.displayNameEn}
          </Text>
          <Text
            numberOfLines={2}
            ellipsizeMode={'tail'}
            style={[
              fonts.regular,
              fonts.gray500,
              fonts.size_14,
              !isHorizontal && {
                textAlign: 'center',
              },
            ]}>
            {isRTL ? item?.branchNameAr : item?.branchNameEn}
          </Text>
        </View>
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
  containerVertical: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(5),
    width: moderateScale(165),
    height: Dim.getDimension(160),
    marginVertical: moderateScale(10),
  },
  containerHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: moderateScale(25),
    height: moderateScale(96),
    width: moderateScale(250),
    marginRight: moderateScale(10),
    marginBottom: moderateScale(10),
  },

  image: {
    width: moderateScale(48),
    height: moderateScale(48),
  },
});

export default DescribedIllustration;
