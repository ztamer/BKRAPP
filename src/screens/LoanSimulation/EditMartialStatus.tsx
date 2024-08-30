import { FC, useState } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { StyleSheet, View } from 'react-native';
import { BaseButton } from '@/components/atoms';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { moderateScale } from '@/helpers/dim';

interface IEditMartialStatusProps {
  onChange: (value: MARITAL_STATUSES | undefined) => void;
  defaultValue?: MARITAL_STATUSES;
}

const EditMartialStatus: FC<IEditMartialStatusProps> = ({
  onChange,
  defaultValue,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('common');

  const [maritalStatus, setMaritalStatus] = useState<
    MARITAL_STATUSES | undefined
  >(defaultValue);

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
          setMaritalStatus(selectedMaritalStatus);
        }}
      />
      <View style={styles.buttonContainer}>
        <BaseButton
          label={t('UPDATE')}
          labelStyle={{ color: colors.primaryLime }}
          type={'darkPrimary'}
          width={'100%'}
          onPress={() => {
            onChange(maritalStatus);
          }}
          withShadow
        />
      </View>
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
