import React from 'react';
import { StyleSheet, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import moment from 'moment-timezone';
import { Installment } from '@/types/schemas/loan';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText, ImageVariant } from '@/components/atoms';
import { CheckIcon } from '@/components/atoms/Icons';

type InstallmentItemProps = {
  index: number;
  item: Installment;
};

const InstallmentItem = ({ index, item }: InstallmentItemProps) => {
  const { layout, borders, gutters, images, backgrounds } = useTheme();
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
        return index === 0 ? '#CC7E22' : '#DEEBED';
      default:
        return '#C3D72D';
    }
  };
  return (
    <View style={[layout.relative, gutters.marginTop_12, layout.colVCenter]}>
      <View
        style={[
          backgrounds.light,
          styles.boxShadow,
          borders.rounded_12,
          layout.row,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.paddingHorizontal_14,
          { height: moderateScale(80), width: moderateScale(320) },
        ]}>
        <View
          style={[gutters.marginHorizontal_5, { width: moderateScale(180) }]}>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            weight={TextWeight.Bold}>
            {item.status === 'UNPAID' ? 'Due date' : ''}{' '}
            {moment(item.paymentDate).format('DD MMM YYYY')}
          </BaseText>
          {item.status === 'UNPAID' ? (
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              EGP {item.paymentMethod} due
            </BaseText>
          ) : (
            <View style={[layout.row, gutters.columnGap_5, layout.itemsCenter]}>
              <CheckIcon fill={'#C3D72D'} width={moderateScale(16)} />
              <BaseText
                variant={TextVariant.M}
                textAlign={'left'}
                color={'gray200'}>
                Paied with {item.paymentMethod}
              </BaseText>
            </View>
          )}
        </View>
        <View style={[layout.justifyStart]}>
          {item.paymentMethod ? (
            <View
              style={[
                layout.row,
                layout.width60,
                gutters.columnGap_10,
                layout.itemsCenter,
              ]}>
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {item.paymentAmount} EGP
              </BaseText>
              <ImageVariant
                source={
                  item.paymentMethod === 'PAYPAL'
                    ? images.paymentMethods.masterCard
                    : images.paymentMethods.fawri
                }
              />
            </View>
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
    width: moderateScale(35),
    top: moderateScale(35),
    borderTopWidth: moderateScale(6),
    transform: [{ rotate: '-90deg' }],
    left: -3,
  },
  boxShadow: {
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
});
export default InstallmentItem;
