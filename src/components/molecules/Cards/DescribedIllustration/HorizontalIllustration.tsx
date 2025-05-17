/* eslint-disable no-nested-ternary */
import { BaseText, ImageVariant } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { MerchantBranchDto } from '@/types/schemas/merchant';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import * as env from '../../../../../env.json';

export enum Direction {
  VERTICAL = 'vertical',
  HORIZONTAL = 'horizontal',
}

interface ClauseProps {
  navigateToDetails?: () => void;
  // fullName?: boolean;
  item?: MerchantBranchDto;
}

const HorizontalIllustration: React.FC<ClauseProps> = ({
  navigateToDetails,
  item,
}) => {
  const { isRTL } = useLanguageOrientation();
  const { fonts, layout, borders, backgrounds, gutters } = useTheme();

  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  const getImageDisplayCondtion = () =>
    item?.logo?.fullUrl && !errorLoadingLogo;
  const getImageLoading = () => loadingLogo;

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
        {getImageDisplayCondtion() && item?.consented ? (
          <FastImage
            source={{
              uri: `${env?.GATEWAY_URL}${item?.logo?.fullUrl ?? ''}`,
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
              console.error(
                'Error loading imageH: ',
                `${env?.GATEWAY_URL}${item?.logo?.fullUrl ?? ''}`,
              );
              setErrorLoadingLogo(true);
              setLoadingLogo(false);
            }}
            resizeMode={FastImage.resizeMode.contain}
          />
        ) : getImageLoading() ? (
          <SkeletonCard
            height={moderateScale(48)}
            width={moderateScale(40)}
            style={{
              borderRadius: 8,
            }}
          />
        ) : (
          <ImageVariant
            source={require('@/__mocks__/images/home/BIS.png')}
            style={[styles.image, borders.rounded_8]}
          />
        )}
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
  },

  image: {
    width: moderateScale(48),
    height: moderateScale(48),
  },
});

export default HorizontalIllustration;
