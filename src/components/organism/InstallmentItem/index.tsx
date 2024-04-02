import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import moment from 'moment-timezone';
import { Installment } from '@/types/schemas/loan';
import { useTheme } from '@/theme';

type InstallmentItemProps = {
  item: Installment;
};

const InstallmentItem = ({ item }: InstallmentItemProps) => {
  const { layout, borders, gutters, common } = useTheme();
  const borderColor = item.status === 'PAID' ? '#9FC1F0' : '#FFC252';

  return (
    <View style={[layout.relative, gutters.marginTop_12, layout.colVCenter]}>
      <View
        style={[
          common.backgroundWhite,
          borders.rounded_20,
          layout.row,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.paddingHorizontal_14,
          { height: moderateScale(80), width: moderateScale(334) },
        ]}>
        <View
          style={[gutters.marginHorizontal_5, { width: moderateScale(180) }]}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Due date {moment(item.paymentDate).format('DD MMM YYYY')}
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Amount due EGP {item.paymentAmount}
          </BaseText>
        </View>
        <View style={[layout.justifyStart]}>
          <BaseText
            variant={TextVariant.M}
            textAlign={'right'}
            color={'gray400'}>
            {item.status}
          </BaseText>
        </View>
      </View>
      <View
        style={[
          layout.absolute,
          borders.rounded_4,
          styles.installmentIndicator,
          {
            borderColor,
          },
        ]}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  installmentIndicator: {
    width: moderateScale(50),
    top: moderateScale(35),
    borderTopWidth: moderateScale(6),
    transform: [{ rotate: '-90deg' }],
    left: -12,
  },
});
export default InstallmentItem;
