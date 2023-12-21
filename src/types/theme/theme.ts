import layout from '@/theme/layout';
import componentGenerators from '@/theme/components';
import type { Theme as NavigationTheme } from '@react-navigation/native';
import type { Colors } from '@/types/theme/colors';
import getImages from '@/theme/images';
import getCommon from '@/theme/common';

import type { Variant } from './config';
import type { Gutters } from './gutters';
import type { Fonts } from './fonts';
import type { Backgrounds } from './backgrounds';
import type { Borders } from './borders';

export type Theme = {
  colors: Colors;
  variant: Variant;
  images: ReturnType<typeof getImages>;
  layout: typeof layout;
  gutters: Gutters;
  fonts: Fonts;
  common: ReturnType<typeof getCommon>;
  backgrounds: Backgrounds;
  borders: Borders;
  navigationTheme: NavigationTheme;
  components: ReturnType<typeof componentGenerators>;
};

export type ComponentTheme = Omit<Theme, 'components' | 'navigationTheme'>;
