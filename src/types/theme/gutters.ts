import { config } from '@/theme/_config';
import { staticGutterStyles } from '@/theme/gutters';

import type {
  ArrayValue,
  RemoveAfterSeparator,
  RemoveBeforeSeparator,
  ToNumber,
} from './common';

type Margins =
  | 'margin'
  | 'marginBottom'
  | 'marginTop'
  | 'marginRight'
  | 'marginLeft'
  | 'marginVertical'
  | 'marginHorizontal'
  | 'marginAuto';

type MarginKeys = `${Margins}_${ArrayValue<typeof config.gutters>}`;

type MarginGutters = {
  [key in MarginKeys]: {
    [K in Extract<RemoveAfterSeparator<key>, Margins>]: ToNumber<
      RemoveBeforeSeparator<key>
    >;
  };
};
type NegativeMargins =
  | 'negative_margin'
  | 'negative_marginBottom'
  | 'negative_marginTop'
  | 'negative_marginRight'
  | 'negative_marginLeft'
  | 'negative_marginVertical'
  | 'negative_marginHorizontal'
  | 'negative_marginAuto';

type NegativeMarginKeys = `${NegativeMargins}_${ArrayValue<
  typeof config.gutters
>}`;

type NegativeMarginGutters = {
  [key in NegativeMarginKeys]: {
    [K in Extract<
      RemoveAfterSeparator<RemoveBeforeSeparator<key>>,
      NegativeMargins
    >]: ToNumber<RemoveBeforeSeparator<key>>;
  };
};

type Paddings =
  | 'padding'
  | 'paddingBottom'
  | 'paddingTop'
  | 'paddingRight'
  | 'paddingLeft'
  | 'paddingVertical'
  | 'paddingHorizontal';

type PaddingKeys = `${Paddings}_${ArrayValue<typeof config.gutters>}`;

type PaddingGutters = {
  [key in PaddingKeys]: {
    [K in Extract<RemoveAfterSeparator<key>, Paddings>]: ToNumber<
      RemoveBeforeSeparator<key>
    >;
  };
};

type Gaps = 'rowGap' | 'columnGap' | 'gap';
type GapsKeys = `${Gaps}_${ArrayValue<typeof config.gutters>}`;

type GapsGutters = {
  [key in GapsKeys]: {
    [K in Extract<RemoveAfterSeparator<key>, Gaps>]: ToNumber<
      RemoveBeforeSeparator<key>
    >;
  };
};
export type Gutters = MarginGutters &
  NegativeMarginGutters &
  GapsGutters &
  PaddingGutters &
  typeof staticGutterStyles;
