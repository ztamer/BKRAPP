import { createContext, PropsWithChildren, useEffect, useState } from 'react';
import {
  generateFontSizes,
  generateFontColors,
  staticFontStyles,
  generateFontFamilies,
} from '@/theme/fonts';
import {
  generateBorderColors,
  generateBorderRadius,
  generateBorderWidths,
} from '@/theme/borders';
import layout from '@/theme/layout';
import componentsGenerator from '@/theme/components';
import { generateBackgrounds } from '@/theme/backgrounds';
import { generateGutters } from '@/theme/gutters';
import generateConfig from '@/theme/ThemeProvider/generateConfig';

import type { MMKV } from 'react-native-mmkv';
import type { ComponentTheme, Theme } from '@/types/theme/theme';
import type {
  FulfilledThemeConfiguration,
  Variant,
} from '@/types/theme/config';
import images from '@/theme/images';
import getCommon from '@/theme/common';
// Types

type Context = Theme & {
  changeTheme: (variant: Variant) => void;
};

export const ThemeContext = createContext<Context | undefined>(undefined);

type Props = PropsWithChildren<{
  storage: MMKV;
}>;

function ThemeProvider({ children, storage }: Props) {
  // Current theme variant
  const [variant, setVariant] = useState(
    (storage.getString('theme') as Variant) || 'default',
  );

  // Initialize theme at default if not defined
  useEffect(() => {
    const appHasThemeDefined = storage.contains('theme');
    if (!appHasThemeDefined) {
      storage.set('theme', 'default');
      setVariant('default');
    }
  }, []);

  const changeTheme = (nextVariant: Variant) => {
    setVariant(nextVariant);
    storage.set('theme', nextVariant);
  };

  // Flatten config with current variant
  const fullConfig = generateConfig(
    variant,
  ) satisfies FulfilledThemeConfiguration;

  const fonts = {
    ...generateFontSizes(),
    ...generateFontColors(fullConfig),
    ...generateFontFamilies(),
    ...staticFontStyles,
  };

  const backgrounds = generateBackgrounds(fullConfig);

  const borders = {
    ...generateBorderColors(fullConfig),
    ...generateBorderRadius(),
    ...generateBorderWidths(),
  };

  const navigationTheme = {
    dark: variant === 'dark',
    colors: fullConfig.navigationColors,
  };

  const theme = {
    colors: fullConfig.colors,
    variant,
    gutters: generateGutters(),
    layout,
    images: images(),
    fonts,
    common: getCommon(),
    backgrounds,
    borders,
  } as ComponentTheme;

  const components = componentsGenerator(theme);

  // eslint-disable-next-line react/jsx-no-constructed-context-values
  const value = { ...theme, components, navigationTheme, changeTheme };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
