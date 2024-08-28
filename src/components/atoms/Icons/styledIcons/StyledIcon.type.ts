import type { FC } from 'react';

export type StyledIconProps = {
  color?: string;
  size: number;
};
export type StyledIconComponent<T = object> = FC<StyledIconProps & T>;
