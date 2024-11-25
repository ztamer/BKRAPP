import { FC, useMemo } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';

export interface ISelectLevelProps {
  onChange: (value: { en: string; ar: string }) => void;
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
  const { t } = useTranslation('common');

  const optionsData = useMemo(
    () =>
      options?.map?.(option => ({
        //@ts-ignore-next-line
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
        label: t(option?.key?.toString?.()) as string,
        value: {
          en: option?.value?.toString?.(),
          ar: option?.value?.toString?.(),
        },
      })),
    [options],
  );

  return (
    <View
      style={[layout.fullHeight, layout.fullWidth, gutters.marginVertical_16]}>
      <AnimatedSelect<{ en: string; ar: string }>
        defaultValue={defaultValue}
        options={optionsData}
        onChange={selectedValue => {
          onChange(selectedValue);
        }}
        customIsSelected={option => defaultValue === option.value.en}
      />
    </View>
  );
};

export default SelectLastYearSchoolName;
