import { useTheme } from '@/theme';
import { Colors } from '@/types/theme/colors';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';

const RadioCircle: FC<{ checked?: boolean }> = ({ checked = false }) => {
  const { colors } = useTheme();
  const circleStyles = useCircleStyles(colors);

  return checked ? (
    <View
      style={[
        circleStyles.circleContainer,
        circleStyles.circleContainerChecked,
      ]}>
      <View style={circleStyles.innerCircle} />
    </View>
  ) : (
    <View style={circleStyles.circleContainer} />
  );
};

const useCircleStyles = (colors: Colors) =>
  StyleSheet.create({
    circleContainer: {
      height: 32,
      width: 32,
      borderRadius: 50,
      borderColor: '#8ABABF',
      borderWidth: 1,
    },
    circleContainerChecked: {
      backgroundColor: colors.primaryLimeDark,
    },
    innerCircle: {
      height: 18,
      width: 18,
      borderRadius: 50,
      backgroundColor: colors.primaryLime,
      position: 'absolute',
      top: 6,
      left: 6,
    },
  });

export default RadioCircle;
