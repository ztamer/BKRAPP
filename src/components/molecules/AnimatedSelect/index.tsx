import RadioCircle from '@/components/atoms/RadioCircle';
import FontFamilyType from '@/enums/FontFamily';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { Fonts } from '@/types/theme/fonts';
import { FC, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface IOptionProps {
  label: string;
  value: string;
  isSelected: boolean;
  onSelect: () => void;
  renderCustomComponent?: (option: {
    label: string;
    value: string;
  }) => ReactNode;
  itemStyle?: StyleProp<ViewStyle>;
}

const Option: FC<IOptionProps> = ({
  label,
  value,
  isSelected,
  onSelect,
  renderCustomComponent,
  itemStyle,
}) => {
  const { fonts, layout, gutters, backgrounds } = useTheme();
  const styles = useStyles(fonts);
  const { isRTL } = useLanguageOrientation();

  const opacity = useSharedValue(0);
  const translateX = useSharedValue(isRTL ? 400 : -400);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(opacity.value, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      }),
      transform: [
        {
          translateX: withTiming(translateX.value, {
            duration: 400,
            easing: Easing.out(Easing.ease),
          }),
        },
      ],
    };
  });

  useEffect(() => {
    opacity.value = !isSelected ? 0 : 1;
    // eslint-disable-next-line no-nested-ternary
    translateX.value = !isSelected ? (isRTL ? 400 : -400) : 0;
  }, [isSelected]);

  return (
    <View>
      <Animated.View
        style={[
          isSelected ? backgrounds.primaryLime : null,
          layout.fullWidth,
          layout.absolute,
          layout.fullHeight,
          animatedStyle,
        ]}
      />
      <TouchableWithoutFeedback onPress={onSelect}>
        <View
          style={[
            layout.rowHCenter,
            isRTL && { flexDirection: 'row-reverse' },
            layout.justifyBetween,
            gutters.paddingVertical_10,
            gutters.paddingHorizontal_20,
            itemStyle,
          ]}>
          <Text
            numberOfLines={1}
            ellipsizeMode={'tail'}
            style={isSelected ? styles.optionSelected : styles.option}>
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
  containerStyle?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
}

const AnimatedSelect = <R extends string>({
  options,
  onChange,
  defaultValue,
  renderCustomComponent,
  containerStyle,
  itemStyle,
}: IAnimatedSelectProps<R>) => {
  const [selectedOption, setSelectedOption] = useState<R | null>(null);
  const selectOptions = useMemo(() => options, [JSON.stringify(options)]);

  return (
    <ScrollView contentContainerStyle={[containerStyle]}>
      {selectOptions.map(option => (
        <Option
          key={option.value + Math.random().toString(36).substr(2, 9)}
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
          itemStyle={itemStyle}
        />
      ))}
    </ScrollView>
  );
};

const useStyles = (fonts: Fonts) =>
  StyleSheet.create({
    option: {
      fontFamily: FontFamilyType.primaryLight,
      fontSize: fonts.size_16.fontSize,
      color: '#565656',
      width: '85%',
    },
    optionSelected: {
      fontFamily: FontFamilyType.primaryBold,
      fontSize: fonts.size_16.fontSize,
      color: '#2C2C2C',
      width: '85%',
    },
  });

export default AnimatedSelect;
