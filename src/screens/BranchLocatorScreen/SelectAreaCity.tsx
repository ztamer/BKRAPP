import { FC, useMemo } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { View } from 'react-native';
import { useTheme } from '@/theme';

interface ISelectLevelProps {
  onChange: (value: string | undefined) => void;
  defaultValue?: string;
  options: {
    key: number;
    value: string;
  }[];
}

const SelectAreaCity: FC<ISelectLevelProps> = ({
  onChange,
  defaultValue,
  options,
}) => {
  const { layout, gutters } = useTheme();

  const optionsData = useMemo(
    () =>
      options?.map?.(option => ({
        label: option?.value,
        value: option?.value,
      })),
    [options.length],
  );
  return (
    <View
      style={[layout.fullHeight, layout.fullWidth, gutters.marginVertical_16]}>
      <AnimatedSelect<string>
        defaultValue={defaultValue}
        options={optionsData}
        onChange={selectedValue => {
          onChange(selectedValue);
        }}
      />
    </View>
  );
};

export default SelectAreaCity;
