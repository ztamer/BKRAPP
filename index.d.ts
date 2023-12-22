declare module '*.png';

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';

  export type IconType = {
    width?: number;
    height?: number;
    fill?: string;
  };
  const content: React.FC<SvgProps & IconType>;
  export default content;
}
