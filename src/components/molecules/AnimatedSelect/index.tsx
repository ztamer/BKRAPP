import RadioCircle from '@/components/atoms/RadioCircle';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';
import { normalizeArabicString } from '@/helpers/utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { Fonts } from '@/types/theme/fonts';
import { FC, ReactNode, useEffect, useState } from 'react';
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
  value: string | object;
  isSelected: boolean;
  onSelect: () => void;
  renderCustomComponent?: (option: {
    label: string;
    value: string | object;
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
  const { isRTL } = useLanguageOrientation();
  const FontFamilyType = isRTL ? FontFamilyTypeAR : FontFamilyTypeEN;
  const styles = useStyles(fonts, FontFamilyType);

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
            layout.justifyBetween,
            gutters.paddingVertical_10,
            gutters.paddingHorizontal_20,
            itemStyle,
            isRTL && layout.rowReverse,
          ]}>
          {renderCustomComponent ? (
            renderCustomComponent({ label, value })
          ) : (
            <Text
              numberOfLines={1}
              ellipsizeMode={'tail'}
              style={[
                isSelected ? styles.optionSelected : styles.option,
                isRTL && { textAlign: 'right' },
              ]}>
              {label}
            </Text>
          )}

          <RadioCircle checked={isSelected} />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

interface IAnimatedSelectProps<R extends string | object> {
  options: Array<{ label: string; value: R }>;
  onChange: (value: R) => void;
  defaultValue?: R | string;
  renderCustomComponent?: (option: {
    label: string;
    value: string | object;
  }) => ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  customIsSelected?: (option: { label: string; value: R }) => boolean;
}

const AnimatedSelect = <R extends string | object>({
  options: selectOptions,
  onChange,
  defaultValue,
  renderCustomComponent,
  containerStyle,
  itemStyle,
  customIsSelected,
}: IAnimatedSelectProps<R>) => {
  const [selectedOption, setSelectedOption] = useState<R | null>(null);

  const isSelected = (option: { label: string; value: R }) => {
    if (customIsSelected) {
      return customIsSelected(option);
    }
    return selectedOption
      ? normalizeArabicString(selectedOption) ===
          normalizeArabicString(option.value)
      : normalizeArabicString(defaultValue) ===
          normalizeArabicString(option.value);
  };

  return (
    <ScrollView contentContainerStyle={[containerStyle]}>
      {selectOptions.map((option, index) => (
        <Option
          key={option.value + index.toString()}
          label={option.label}
          value={option.value}
          isSelected={isSelected(option)}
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

const useStyles = (
  fonts: Fonts,
  FontFamilyType: typeof FontFamilyTypeAR | typeof FontFamilyTypeEN,
) =>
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
