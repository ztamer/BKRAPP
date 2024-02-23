import { useTheme } from '@/theme';
import React from 'react';
import { View, Text } from 'react-native';

interface ClauseProps {
  index?: number;
  title: string;
  descriptiveText: string;
}
const DescribedIllustration: React.FC<ClauseProps> = ({
  index,
  title,
  descriptiveText,
}) => {
  const { gutters, fonts } = useTheme();
  const clauseTitle = index ? `${index} ${title}` : title;
  return (
    <View style={[gutters.marginHorizontal_20]}>
      <Text
        style={[
          fonts.textLeft,
          fonts.bold,
          fonts.textDark,
          fonts.size_18,
          gutters.marginBottom_10,
        ]}>
        {clauseTitle}
      </Text>
      <Text style={[fonts.textLeft, fonts.textDark, fonts.size_16]}>
        {descriptiveText}
      </Text>
    </View>
  );
};
export default DescribedIllustration;
