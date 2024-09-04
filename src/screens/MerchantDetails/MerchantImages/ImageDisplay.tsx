import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { APIS } from '@/config/endPoints';
import { moderateScale } from '@/helpers/dim';
import { getMerchantLoaderSelector } from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { ImageResult } from '@/types/schemas/merchant';
import React, { FC, useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';

export type ImageDisplayProps = {
  fileName: string;
};

export const ImageDisplay: FC<ImageDisplayProps> = ({ fileName }) => {
  const [imageData, setImageData] = useState<ImageResult | null>(null);
  const [loading, setLoading] = useState(true);

  const merchantDetailsLoading: boolean = useSelector(
    getMerchantLoaderSelector,
  );

  const { gutters, borders } = useTheme();

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
        const response = await fetch(`${endpoint}/${fileName}`);
        if (response.status === 200) {
          const result: ImageResult = await response.json();
          setImageData(result);
        }
      } catch (error) {
        console.error('Error fetching image data  :', error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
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
          key={`merchant-image-${imageData?.name}`}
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
          onError={() => setLoading(false)}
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
