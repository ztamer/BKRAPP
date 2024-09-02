import { FC, ReactNode, useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import FontFamilyType from '@/enums/FontFamily';
import { useTheme } from '@/theme';
import { Fonts } from '@/types/theme/fonts';
import { Colors } from '@/types/theme/colors';
import RadioCircle from '@/components/atoms/RadioCircle';

interface IOptionProps {
  label: string;
  value: string;
  isSelected: boolean;
  onSelect: () => void;
  renderCustomComponent?: (option: {
    label: string;
    value: string;
  }) => ReactNode;
}

const Option: FC<IOptionProps> = ({
  label,
  value,
  isSelected,
  onSelect,
  renderCustomComponent,
}) => {
  const { fonts, colors } = useTheme();
  const styles = useStyles(fonts, colors);

  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-100);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(opacity.value, { duration: 500 }),
      transform: [
        { translateX: withTiming(translateX.value, { duration: 500 }) },
      ],
    };
  });

  useEffect(() => {
    opacity.value = !isSelected ? 0 : 1;
    translateX.value = !isSelected ? -100 : 0;
  }, [isSelected]);

  return (
    <View>
      <Animated.View
        style={[
          isSelected ? styles.rowChecked : styles.rowUnchecked,
          animatedStyle,
        ]}
      />
      <TouchableWithoutFeedback onPress={onSelect}>
        <View style={styles.row}>
          <Text style={isSelected ? styles.optionSelected : styles.option}>
            {renderCustomComponent
              ? renderCustomComponent({ label, value })
              : label}
          </Text>
          <RadioCircle checked={isSelected} />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

interface IAnimatedSelectProps<R extends string> {
  options: Array<{ label: string; value: R }>;
  onChange: (value: R) => void;
  defaultValue?: R;
  renderCustomComponent?: (option: {
    label: string;
    value: string;
  }) => ReactNode;
}

const AnimatedSelect = <R extends string>({
  options,
  onChange,
  defaultValue,
  renderCustomComponent,
}: IAnimatedSelectProps<R>) => {
  const [selectedOption, setSelectedOption] = useState<R | null>(null);

  return (
    <ScrollView>
      {options.map(option => (
        <Option
          key={option.value}
          label={option.label}
          value={option.value}
          isSelected={
            selectedOption
              ? selectedOption === option.value
              : defaultValue === option.value
          }
          onSelect={() => {
            setSelectedOption(option.value);
            onChange(option.value);
          }}
          renderCustomComponent={renderCustomComponent}
        />
      ))}
    </ScrollView>
  );
};

const useStyles = (fonts: Fonts, colors: Colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertcal: 10,
      paddingHorizontal: 20,
      height: 48,
      width: '100%',
      position: 'absolute',
      backgroundColor: 'transparent',
    },
    rowChecked: {
      height: 48,
      width: '100%',
      backgroundColor: colors.primaryLime,
    },
    rowUnchecked: {
      height: 48,
      width: '100%',
    },
    option: {
      fontFamily: FontFamilyType.primaryLight,
      fontSize: fonts.size_16.fontSize,
      color: '#565656',
    },
    optionSelected: {
      fontFamily: FontFamilyType.primaryBold,
      fontSize: fonts.size_16.fontSize,
      color: '#2C2C2C',
    },
  });

export default AnimatedSelect;
