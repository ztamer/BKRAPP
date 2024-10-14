import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { moderateScale } from '@/helpers/dim';
import { useFetchImage } from '@/hooks/useFetchImage';
import { getMerchantLoaderSelector } from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import React, { FC, useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';

export type ImageDisplayProps = {
  fileName: string;
};

export const ImageDisplay: FC<ImageDisplayProps> = ({ fileName }) => {
  const { gutters, borders } = useTheme();
  const { handleFetch, imageData, loading } = useFetchImage();

  const merchantDetailsLoading: boolean = useSelector(
    getMerchantLoaderSelector,
  );

  useEffect(() => {
    if (fileName) {
      handleFetch(fileName);
    }
  }, [fileName]);

  if (loading || merchantDetailsLoading) {
    return (
      <SkeletonCard
        width={moderateScale(266)}
        height={moderateScale(200)}
        style={{
          borderRadius: moderateScale(20),
          marginHorizontal: moderateScale(10),
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      {imageData && (
        <Image
          key={`merchant-image-${imageData.name}`}
          source={{ uri: `data:image/png;base64,${imageData.content}` }}
          style={[
            borders.rounded_20,
            gutters.marginHorizontal_10,
            {
              width: moderateScale(266),
              height: moderateScale(200),
            },
          ]}
          resizeMode={'contain'}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
