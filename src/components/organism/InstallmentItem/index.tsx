import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  CustomSuccessIcon,
  InstallmentStatusIcon,
} from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import { LoanSchedule } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import moment from 'moment-timezone';
import { rgba } from 'polished';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

type InstallmentItemProps = {
  index: number;
  item: LoanSchedule & { dueDays?: number };
  isActive: boolean;
};

const InstallmentItem = ({ index, item, isActive }: InstallmentItemProps) => {
  const { layout, borders, gutters, images, backgrounds, colors, fonts } =
    useTheme();
  const { t } = useTranslation(['loan']);

  const statusColor = {
    DUE: colors.alertingOrange,
    GRACE_PERIOD: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primaryLime,
    FULLY_PAID: colors.primaryLime,
    UPCOMING: colors.grayLight,
  };

  const getDueStatus = () => {
    switch (item?.status) {
      case InstallmentStatus.OVERDUE:
        return `${t('overdue')} ${Math.abs(item?.dueDays ?? 0)} ago`;
      case InstallmentStatus.DUE:
      case InstallmentStatus.GRACE_PERIOD:
        return `${t('due')} ${t('in')} ${Math.abs(item?.dueDays ?? 0)}d`;
      case InstallmentStatus.UPCOMING:
        return t('upcoming');
      case InstallmentStatus.PAID:
        return t('paid');
      default:
        return 'N/A'; // Handle unexpected status values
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
            {moment(item?.repaymentDate).format('DD MMM YYYY')}
          </BaseText>
          {item?.status !== 'PAID' ? (
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              {formatCurrency(item?.totalRepayment)} {t('due').toLowerCase()}
            </BaseText>
          ) : (
            <View style={[layout.row, gutters.columnGap_5, layout.itemsCenter]}>
              <CustomSuccessIcon
                height={moderateScale(16)}
                width={moderateScale(16)}
              />
              <BaseText
                variant={TextVariant.M}
                textAlign={'left'}
                color={'gray200'}>
                {t('make_payment.paid_with', { cardType: 'N/A' })}
              </BaseText>
            </View>
          )}
        </View>
        <View style={[layout.justifyStart]}>
          {item?.status === InstallmentStatus.PAID ? (
            <View
              style={[layout.row, gutters.columnGap_10, layout.itemsCenter]}>
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {formatCurrency(item?.totalRepayment)}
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
                  variant={TextVariant.M}
                  style={[
                    fonts.bold,
                    {
                      color: isActive
                        ? statusColor[item?.status]
                        : colors.primary,
                    },
                  ]}>
                  {isActive ? getDueStatus() : 'Fully Settled'}
                </BaseText>
                <InstallmentStatusIcon size={20} status={item?.status} />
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
              backgroundColor: statusColor[item?.status],
            },
          ]}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  installmentIndicator: {
    width: moderateScale(4),
    height: moderateScale(50),
  },
  boxShadow: {
    shadowColor: rgba('#003A3F', 0.5),
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
});
export default InstallmentItem;
