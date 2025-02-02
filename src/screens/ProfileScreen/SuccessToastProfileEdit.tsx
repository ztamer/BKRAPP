import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import { SuccessCheck } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';

type SuccessToastProfileEditType = {
  title: string;
};

const SuccessToastProfileEdit = ({
  title = '',
}: SuccessToastProfileEditType) => {
  const { gutters } = useTheme();

  return (
    <View style={[styles.container, gutters.padding_10]}>
      <SuccessCheck width={moderateScale(25)} height={moderateScale(25)} />
      <Text style={[styles.titleStyle]}>{title}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ECF3BE',
    borderRadius: 7,
    flexDirection: 'row',
    gap: 7,
  },
  titleStyle: {
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
  },
});
export default SuccessToastProfileEdit;
