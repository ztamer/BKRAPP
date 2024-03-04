import { TouchableOpacity } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import React from 'react';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';

type AlphabetButtonProps = {
  letter: string;
  scrollTo: (letter: string) => void;
  selectedChar: string;
};
const HEIGHT = moderateScale(35);
const WIDTH = moderateScale(35);
const AlphabetButton = ({
  letter,
  scrollTo,
  selectedChar,
}: AlphabetButtonProps) => {
  const { gutters, borders, common, layout } = useTheme();
  return (
    <TouchableOpacity
      onPress={() => scrollTo(letter)}
      style={[
        borders.rounded_10,
        gutters.padding_5,
        layout.itemsCenter,
        letter === selectedChar && common.backgroundWhite,
        {
          width: WIDTH,
          height: HEIGHT,
        },
      ]}>
      <BaseText variant={TextVariant.M}>{letter}</BaseText>
    </TouchableOpacity>
  );
};
export default AlphabetButton;
