import { TouchableOpacity } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import React from 'react';
import { useTheme } from '@/theme';

type AlphabetButtonProps = {
  letter: string;
  scrollTo: (letter: string) => void;
  selectedChar: string;
};
const AlphabetButton = ({
  letter,
  scrollTo,
  selectedChar,
}: AlphabetButtonProps) => {
  const { gutters, borders, common } = useTheme();
  return (
    <TouchableOpacity
      onPress={() => scrollTo(letter)}
      style={[
        borders.rounded_10,
        gutters.padding_10,
        letter === selectedChar && common.backgroundWhite,
      ]}>
      <BaseText variant={TextVariant.M}>{letter}</BaseText>
    </TouchableOpacity>
  );
};
export default AlphabetButton;
