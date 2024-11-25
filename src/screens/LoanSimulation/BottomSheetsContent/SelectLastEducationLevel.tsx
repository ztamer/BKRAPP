import { FC, useMemo } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const SelectLastEducationLevel: FC<{
  options: Array<{ value: number; key: string; arabic_key: string }>;
  onChange: (value: { en: string; ar: string }) => void;
  defaultValue?: string;
}> = ({ onChange, defaultValue, options }) => {
  const { layout, gutters } = useTheme();
  const { isRTL } = useLanguageOrientation();

  const optionsData = useMemo(
    () =>
      options?.map?.(option => ({
        label: isRTL
          ? option?.arabic_key?.toString?.()
          : option?.key?.toString?.(),
        value: {
          en: option?.key?.toString?.(),
          ar: option?.arabic_key?.toString?.(),
          originalValue: option.value,
        },
      })),
    [options, isRTL],
  );

  return (
    <View
      style={[layout.fullHeight, layout.fullWidth, gutters.marginVertical_16]}>
      <AnimatedSelect<{ en: string; ar: string; originalValue: number }>
        defaultValue={defaultValue}
        options={optionsData}
        onChange={selectedValue => {
          onChange(selectedValue);
        }}
        customIsSelected={option =>
          option?.value?.originalValue?.toString() === defaultValue
        }
      />
    </View>
  );
};

export default SelectLastEducationLevel;
