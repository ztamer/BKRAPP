import { Dimensions, DimensionValue } from 'react-native';

export const Dim = {
  getDimension(dim: number) {
    return (dim * Dimensions.get('window').height) / 896;
  },
  getHorizontalDimension(dim: number) {
    return (dim * Dimensions.get('window').width) / 414;
  },
  getFullWidth() {
    return Dimensions.get('window').width;
  },
  getFullHeight() {
    return Dimensions.get('window').height;
  },
  setMaxHeight(height: DimensionValue) {
    return {
      maxHeight: height,
    };
  },
  setMinWidth(width: DimensionValue) {
    return {
      minWidth: width,
    };
  },
};
export const moderateScale = (size: number, factor = 0.5) =>
  size + (Dim.getHorizontalDimension(size) - size) * factor;
export const addNavbarDimension = (dim: number) => {
  return (
    dim + Dimensions.get('screen').height - Dimensions.get('window').height
  );
};

export const TAB_BAR_HEIGHT = 64;
export const HEADER_HEIGHT = 35;
