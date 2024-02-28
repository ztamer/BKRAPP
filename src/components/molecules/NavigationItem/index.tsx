import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';

type NavigationItemProps = {
  label: string;
  onPress?: (item: any) => void;
};
const NavigationItem: React.FC<NavigationItemProps> = ({ label, onPress }) => {
  const { layout, gutters, common } = useTheme();

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.paddingVertical_16,
          gutters.marginHorizontal_20,
          common.divider,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          {label}
        </BaseText>
        <ArrowLineIcon />
      </View>
    </TouchableOpacity>
  );
};

export default NavigationItem;
