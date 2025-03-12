/* eslint-disable no-nested-ternary */
import { ImageVariant } from '@/components/atoms';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { moderateScale } from '@/helpers/dim';
import { useFetchImage } from '@/hooks/useFetchImage';
import { useTheme } from '@/theme';
import React, { FC, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import * as env from '../../../../env.json';

export type ImageDisplayProps = {
  fileUrl: string;
};

export const ImageDisplay: FC<ImageDisplayProps> = ({ fileUrl }) => {
  const { gutters, borders } = useTheme();

  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  //begin of deprecated download
  const { handleFetch, imageData, loading } = useFetchImage();
  useEffect(() => {
    if (env.USE_DEPRECATED_DOWNLOAD && fileUrl) {
      handleFetch(fileUrl);
    }
  }, [fileUrl]);
  //end of deprecated download

  const getImageDisplayCondtion = () =>
    env.USE_DEPRECATED_DOWNLOAD
      ? imageData?.content && !errorLoadingLogo
      : fileUrl && !errorLoadingLogo;
  const getImageLoading = () =>
    env.USE_DEPRECATED_DOWNLOAD ? loading : loadingLogo;

  return (
    <View style={styles.container}>
      {getImageDisplayCondtion() ? (
        <FastImage
          source={{
            uri: env.USE_DEPRECATED_DOWNLOAD
              ? // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                `data:image/png;base64,${imageData?.content}`
              : `${env?.GATEWAY_URL}${fileUrl ?? ''}`,
            cache: FastImage.cacheControl.immutable,
          }}
          style={[
            borders.rounded_20,
            gutters.marginHorizontal_10,
            {
              width: moderateScale(266),
              height: moderateScale(200),
            },
          ]}
          onLoadStart={() => {
            setLoadingLogo(true);
          }}
          onLoadEnd={() => {
            setLoadingLogo(false);
          }}
          onError={() => {
            console.error('Error loading imageID: ', fileUrl);
            setErrorLoadingLogo(true);
            setLoadingLogo(false);
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
      ) : getImageLoading() ? (
        <SkeletonCard
          width={moderateScale(266)}
          height={moderateScale(200)}
          style={{
            borderRadius: moderateScale(20),
            marginHorizontal: moderateScale(10),
          }}
        />
      ) : (
        <ImageVariant
          source={require('@/__mocks__/images/home/BIS.png')}
          style={[
            borders.rounded_20,
            gutters.marginHorizontal_10,
            {
              width: moderateScale(266),
              height: moderateScale(200),
            },
          ]}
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
