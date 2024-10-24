import { FC } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { View } from 'react-native';
import { useTheme } from '@/theme';

export interface ISelectLevelProps {
  onChange: (value: string | undefined) => void;
  defaultValue?: string;
  options: {
    key: number;
    value: string;
  }[];
}

const SelectLastYearSchoolName: FC<ISelectLevelProps> = ({
  onChange,
  defaultValue,
  options,
}) => {
  const { layout, gutters } = useTheme();

  const optionsData = options?.map?.(option => ({
    label: option?.key?.toString?.(),
    value: option?.value?.toString?.(),
  }));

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

export default SelectLastYearSchoolName;
