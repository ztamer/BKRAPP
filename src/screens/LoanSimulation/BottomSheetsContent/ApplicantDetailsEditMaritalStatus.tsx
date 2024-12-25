import { FC } from 'react';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { StyleSheet, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { MARTIAL_STATUS_OPTIONS } from '@/helpers/constants';

export interface IEditMartialStatusProps {
  onChange: (value: string) => void;
  defaultValue?: string;
}

const ApplicantDetailsEditMaritalStatus: FC<IEditMartialStatusProps> = ({
  onChange,
  defaultValue,
}) => {
  return (
    <View style={styles.container}>
      <AnimatedSelect
        defaultValue={defaultValue}
        options={MARTIAL_STATUS_OPTIONS}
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

export default ApplicantDetailsEditMaritalStatus;
