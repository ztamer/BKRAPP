/* eslint-disable @typescript-eslint/restrict-template-expressions */
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { CheckIcon, InstallmentStatusIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Installment } from '@/types/schemas/loan';
import moment from 'moment-timezone';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

type InstallmentItemProps = {
  index: number;
  item: Installment;
};

const InstallmentItem = ({ index, item }: InstallmentItemProps) => {
  const { layout, borders, gutters, images, backgrounds, colors, fonts } =
    useTheme();
  const { t } = useTranslation(['loan']);
  const statusColor = {
    DUE: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primary,
  };

  const status = 'DUE';
  const active = true;

  const getInstallmentBorderColor = (_status: string): string => {
    switch (_status) {
      case 'UNPAID':
        return index === 0 ? '#CC7E22' : '#DEEBED';
      default:
        return '#C3D72D';
    }
  };
  return (
    <View
      style={[
        layout.relative,
        gutters.marginTop_12,
        layout.col,
        gutters.paddingHorizontal_15,
      ]}>
      <View
        style={[
          backgrounds.light,
          styles.boxShadow,
          borders.rounded_12,
          layout.row,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.padding_14,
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
                style={[
                  { width: moderateScale(30), height: moderateScale(20) },
                ]}
                source={images.paymentMethods.masterCard}
              />
            </View>
          ) : (
            <BaseText
              variant={TextVariant.M}
              textAlign={'right'}
              color={'gray400'}
              weight={index === 0 ? TextWeight.Bold : TextWeight.Regular}>
              <View style={[layout.row, gutters.columnGap_5]}>
                <BaseText
                  variant={TextVariant.S}
                  style={[
                    fonts.bold,
                    { color: active ? statusColor[status] : colors.primary },
                  ]}>
                  {active ? `${t(status, status)} in 8d` : 'Fully Settled'}
                </BaseText>
                <InstallmentStatusIcon size={20} status={status} />
              </View>
            </BaseText>
          )}
        </View>
        <View
          style={[
            layout.absolute,
            borders.rounded_4,
            styles.installmentIndicator,
            {
              backgroundColor: getInstallmentBorderColor(item.status),
            },
          ]}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  installmentIndicator: {
    width: moderateScale(5),
    height: moderateScale(50),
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
