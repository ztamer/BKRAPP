import { Dimensions } from 'react-native';

export const Dim = {
  getDimension(dim: number) {
    return (dim * Dimensions.get('window').height) / 812;
  },
  getHorizontalDimension(dim: number) {
    return (dim * Dimensions.get('window').width) / 375;
  },
  getFullWidth() {
    return Dimensions.get('window').width;
  },
  getFullHeight() {
    return Dimensions.get('window').height;
  },
};
export const moderateScale = (size: number, factor: number = 0.5) =>
  size + (Dim.getHorizontalDimension(size) - size) * factor;
export const addNavbarDimension = (dim: number) => {
  return (
    dim + Dimensions.get('screen').height - Dimensions.get('window').height
  );
};

export const TAB_BAR_HEIGHT: number = 64;
export const HEADER_HEIGHT: number = 35;
