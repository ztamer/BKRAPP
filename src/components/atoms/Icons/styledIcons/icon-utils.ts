export type DimensionProps = {
  width: number;
  height: number;
};

export type ThemedStyle = 'dark' | 'light';

export const getImageAutoHeightDimensions = (
  width: number,
  height: number,
  toWidth: number,
  maxWidth?: number,
): DimensionProps => {
  if (maxWidth && toWidth > maxWidth) {
    // eslint-disable-next-line no-param-reassign
    toWidth = maxWidth;
  }
  return {
    width: toWidth,
    height: height * (toWidth / width),
  };
};
