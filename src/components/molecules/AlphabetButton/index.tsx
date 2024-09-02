import { TouchableOpacity } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import React, { memo } from 'react';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';

type AlphabetButtonProps = {
  letter: string;
  scrollTo: (letter: string) => void;
  selectedChar: string;
};
const HEIGHT = moderateScale(40);
const WIDTH = moderateScale(40);
const AlphabetButton = ({
  letter,
  scrollTo,
  selectedChar,
}: AlphabetButtonProps) => {
  const { gutters, borders, backgrounds, layout } = useTheme();
  return (
    <TouchableOpacity
      onPress={() => scrollTo(letter)}
      style={[
        borders.rounded_50,
        gutters.padding_5,
        layout.itemsCenter,
        layout.justifyCenter,
        letter === selectedChar && backgrounds.primaryLight,
        {
          width: WIDTH,
          height: HEIGHT,
        },
      ]}>
      <BaseText
        color={letter === selectedChar ? 'primary' : 'dark'}
        weight={TextWeight.Bold}
        variant={TextVariant.L}>
        {letter}
      </BaseText>
    </TouchableOpacity>
  );
};
export default memo(
  AlphabetButton,
  (prevProps, nextProps) => prevProps.selectedChar === nextProps.selectedChar,
);
