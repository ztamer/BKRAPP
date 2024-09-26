import type { FC } from 'react';

type DimensionProps = {
  width: number;
  height: number;
  toWidth?: number;
  maxWidth?: number;
};
export const getImageAutoHeightDimensions = (
  width: number,
  height: number,
  toWidth: number,
  maxWidth?: number,
): DimensionProps => {
  let finalWidth = toWidth;

  if (maxWidth && toWidth > maxWidth) {
    finalWidth = maxWidth;
  }

  return {
    width: finalWidth,
    height: height * (finalWidth / width),
  };
};

export type StyledIconProps = {
  color?: string;
  strokeColor?: string;
  size: number;
};
export type StyledIconComponent = FC<StyledIconProps>;
