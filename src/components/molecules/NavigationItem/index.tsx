import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { NavigationRightArrowIcon } from '@/components/atoms/Icons';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';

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
          layout.rowHCenter,
          i18next.language === Languages.AR && layout.rowReverse,
        ]}>
        <View
          style={[
            layout.row,
            layout.rowHCenter,
            gutters.columnGap_12,
            i18next.language === Languages.AR && layout.rowReverse,
          ]}>
          {icon}
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            weight={TextWeight.Bold}>
            {label}
          </BaseText>
        </View>
        <NavigationRightArrowIcon
          width={moderateScale(7)}
          height={moderateScale(14)}
          color={'black'}
          style={
            i18next.language === Languages.AR
              ? (layout.rotate180 as StyleProp<ViewStyle>)
              : undefined
          }
        />
      </View>
    </TouchableOpacity>
  );
};

export default NavigationItem;
