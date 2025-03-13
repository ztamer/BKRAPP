/* eslint-disable no-nested-ternary */
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { MerchantBranchDto } from '@/types/schemas/merchant';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  Easing,
  FadeInLeft,
  FadeOutLeft,
} from 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import { ImageVariant } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import * as env from '../../../../../env.json';
import { useFetchImage } from '@/hooks/useFetchImage';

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
  const { isRTL } = useLanguageOrientation();

  //begin of deprecated download
  const { handleFetch, imageData, loading } = useFetchImage();
  useEffect(() => {
    if (env.USE_DEPRECATED_DOWNLOAD && item && item?.logo !== null) {
      handleFetch(item.logo?.uuid);
    }
  }, [item]);
  //end of deprecated download

  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  const isHorizontal = direction === Direction.HORIZONTAL;

  const getImageDisplayCondtion = () =>
    env.USE_DEPRECATED_DOWNLOAD
      ? imageData?.content && !errorLoadingLogo
      : item?.logo?.fullUrl && !errorLoadingLogo;
  const getImageLoading = () =>
    env.USE_DEPRECATED_DOWNLOAD ? loading : loadingLogo;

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
        <View style={[layout.flex_1, layout.justifyCenter]}>
          {getImageDisplayCondtion() ? (
            <FastImage
              source={{
                uri: env.USE_DEPRECATED_DOWNLOAD
                  ? // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                    `data:image/png;base64,${imageData?.content}`
                  : `${env?.GATEWAY_URL}${item?.logo?.fullUrl ?? ''}`,
                cache: FastImage.cacheControl.immutable,
              }}
              style={[styles.image, borders.rounded_8]}
              onLoadStart={() => {
                setLoadingLogo(true);
              }}
              onLoadEnd={() => {
                setLoadingLogo(false);
              }}
              onError={() => {
                console.error('Error loading imageI: ', item?.logo?.fullUrl);
                setErrorLoadingLogo(true);
                setLoadingLogo(false);
              }}
              resizeMode={FastImage.resizeMode.contain}
            />
          ) : getImageLoading() ? (
            <SkeletonCard
              width={moderateScale(48)}
              height={moderateScale(48)}
              style={[borders.rounded_8]}
            />
          ) : (
            <ImageVariant
              source={require('@/__mocks__/images/home/BIS.png')}
              style={[styles.image, borders.rounded_8]}
            />
          )}
        </View>
        <View
          style={{
            flex: 2,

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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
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
