import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { ArrowPointIcon } from '@/components/atoms/Icons';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';

type NavigationItemProps = {
  label: string;
  onPress?: (item: any) => void;
  icon?: React.ReactNode;
};
const NavigationItem: React.FC<NavigationItemProps> = ({
  label,
  onPress,
  icon,
}) => {
  const { layout, gutters, common } = useTheme();

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.paddingVertical_16,
          common.divider,
        ]}>
        <View style={[layout.row, layout.itemsCenter, gutters.columnGap_10]}>
          {icon}
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            weight={TextWeight.Bold}>
            {label}
          </BaseText>
        </View>
        <ArrowPointIcon
          width={moderateScale(25)}
          style={[layout.rotate90Inverse as StyleProp<ViewStyle>]}
        />
      </View>
    </TouchableOpacity>
  );
};

export default NavigationItem;
