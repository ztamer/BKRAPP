import React, { memo } from 'react';
import { Image, ImageProps } from 'react-native';
import { useTheme } from '@/theme';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';
import { isImageSourcePropType } from '@/types/guards/image';
import { TestIDs } from '@/enums/TestIDs';

export type PropsType = {
  name: IllustrationName;
  size?: IllustrationSize;
} & Omit<ImageProps, 'source'>;

export const Illustration = ({
  size = IllustrationSize.XL,
  name,
  ...imageProps
}: PropsType) => {
  const { images } = useTheme();
  if (!name && !isImageSourcePropType(images.illustration[name])) {
    return null;
  }

  return (
    <Image
      testID={TestIDs.ILLUSTRATION}
      {...imageProps}
      width={size}
      height={size * 0.8}
      resizeMode={'contain'}
      source={images.illustration[name]}
      style={{
        height: size * 0.8,
        width: size,
      }}
    />
  );
};

export default memo(Illustration);
