import React from 'react';
import { StyleSheet, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import moment from 'moment-timezone';
import { Installment } from '@/types/schemas/loan';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText, ImageVariant } from '@/components/atoms';

type InstallmentItemProps = {
  index: number;
  item: Installment;
};

const InstallmentItem = ({ index, item }: InstallmentItemProps) => {
  const { layout, borders, gutters, common, images } = useTheme();
  const getInstallmentLabel = (status: string): string => {
    switch (status) {
      case 'UNPAID':
        return index === 0 ? 'Next' : 'Upcoming';
      case 'PAID':
        return 'Paid';
      default:
        return 'Done';
    }
  };
  const getInstallmentBorderColor = (status: string): string => {
    switch (status) {
      case 'UNPAID':
        return index === 0 ? '#9FC1F0' : '#FFC252';
      default:
        return '#ACE5A1';
    }
  };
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
            {item.status === 'UNPAID' ? 'Due date' : 'Paid on'}{' '}
            {moment(item.paymentDate).format('DD MMM YYYY')}
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Amount due EGP
            {item.paymentAmount}
          </BaseText>
        </View>
        <View style={[layout.justifyStart]}>
          {item.paymentMethod ? (
            <ImageVariant
              source={
                item.paymentMethod === 'PAYPAL'
                  ? images.paymentMethods.masterCard
                  : images.paymentMethods.fawri
              }
              style={layout.itemsCenter}
            />
          ) : (
            <BaseText
              variant={TextVariant.M}
              textAlign={'right'}
              color={'gray400'}
              weight={index === 0 ? TextWeight.Bold : TextWeight.Regular}>
              {getInstallmentLabel(item.status)}
            </BaseText>
          )}
        </View>
      </View>
      <View
        style={[
          layout.absolute,
          borders.rounded_4,
          styles.installmentIndicator,
          {
            borderColor: getInstallmentBorderColor(item.status),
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
