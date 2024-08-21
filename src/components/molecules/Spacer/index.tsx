import type { FC } from 'react';
import React from 'react';
import { View, ViewStyle } from 'react-native';

export type StyledProps<T = ViewStyle> = {
  style?: T;
};

const Spacer: FC<
  StyledProps & {
    height?: number | `${number}%`;
    width?: number | `${number}%`;
  }
> = ({ height, width, style }) => {
  return <View style={[style, { height, width }]} />;
};

export default Spacer;
