import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';

type NavigationItemProps = {
  label: string;
  onPress?: (item: any) => void;
};
const NavigationItem: React.FC<NavigationItemProps> = ({ label, onPress }) => {
  const { layout, gutters } = useTheme();

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.paddingVertical_16,
          gutters.marginHorizontal_20,
          styles.containerBorder,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          {label}
        </BaseText>
        <ArrowLineIcon />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  containerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#CBD2E0',
    width: moderateScale(330),
  },
});

export default NavigationItem;
