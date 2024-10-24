import { FC } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { moderateScale } from '@/helpers/dim';

export interface IEditMartialStatusProps {
  onChange: (value: MARITAL_STATUSES | undefined) => void;
  defaultValue?: MARITAL_STATUSES;
}

const EditMartialStatus: FC<IEditMartialStatusProps> = ({
  onChange,
  defaultValue,
}) => {
  const { t } = useTranslation('common');

  const maritalOptions = Object.keys(MARITAL_STATUSES).map(
    maritalStatusKey => ({
      //@ts-ignore-next-line
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      label: t(`marital.${maritalStatusKey}`) as string,
      value:
        MARITAL_STATUSES[maritalStatusKey as keyof typeof MARITAL_STATUSES],
    }),
  );

  return (
    <View style={styles.container}>
      <AnimatedSelect<MARITAL_STATUSES>
        defaultValue={defaultValue}
        options={maritalOptions}
        onChange={selectedMaritalStatus => {
          onChange(selectedMaritalStatus);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: moderateScale(300),
    width: '100%',
  },
  buttonContainer: {
    marginVertical: 30,
    paddingHorizontal: 15,
  },
});

export default EditMartialStatus;
