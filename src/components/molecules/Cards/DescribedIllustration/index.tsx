import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Dim, moderateScale } from '@/helpers/dim';
import { useFetchImage } from '@/hooks/useFetchImage';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { MerchantBranchDto } from '@/types/schemas/merchant';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import Animated, {
  Easing,
  FadeInLeft,
  FadeOutLeft,
} from 'react-native-reanimated';

export enum Direction {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal',
}

interface ClauseProps {
  navigateToDetails?: () => void;
  // fullName?: boolean;
  direction: Direction;
  item?: MerchantBranchDto;
  withAnimation?: boolean;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  navigateToDetails,
  direction,
  item,
  withAnimation = false,
}) => {
  const { fonts, layout, borders, backgrounds, gutters } = useTheme();
  const { handleFetch, imageData, loading } = useFetchImage();

  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);

  const isHorizontal = direction === Direction.HORIZONTAL;

  const { isRTL } = useLanguageOrientation();

  useEffect(() => {
    if (item && item?.logo !== null) {
      handleFetch(item.logo?.uuid);
    }
  }, [item]);

  const Logo = () => {
    if (imageData && !errorLoadingLogo) {
      return (
        <FastImage
          source={{
            uri: `data:image/png;base64,${imageData.content}`,
            priority: FastImage.priority.normal,
            cache: FastImage.cacheControl.immutable,
          }}
          style={[styles.image, borders.rounded_8]}
          onError={() => {
            console.error('Error loading image: ', item?.logo?.uuid);
            setErrorLoadingLogo(true);
          }}
          resizeMode={FastImage.resizeMode.contain}
        />
      );
    }

    if (loading) {
      return (
        <SkeletonCard
          height={moderateScale(48)}
          width={moderateScale(48)}
          style={{
            borderRadius: 8,
          }}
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
      <Animated.View
        entering={
          withAnimation
            ? FadeInLeft.delay(500)
                .duration(1000)
                .easing(Easing.inOut(Easing.quad))
            : undefined
        }
        exiting={
          withAnimation
            ? FadeOutLeft.delay(500)
                .duration(1000)
                .easing(Easing.inOut(Easing.quad))
            : undefined
        }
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
          isRTL && { flexDirection: 'row-reverse', gap: 10 },
        ]}>
        <View style={[layout.flex_1, layout.justifyCenter]}>{Logo()}</View>
        <View
          style={{
            flex: 2,
            // eslint-disable-next-line no-nested-ternary
            alignItems: isHorizontal
              ? isRTL
                ? 'flex-end'
                : 'flex-start'
              : 'center',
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
      </Animated.View>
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
