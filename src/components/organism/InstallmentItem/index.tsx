/* eslint-disable no-nested-ternary */
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  CustomSuccessIcon,
  FilledArrowIcon,
  InstallmentStatusIcon,
} from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import { LoanSchedule } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { rgba } from 'polished';
import React, { PropsWithChildren, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';
import Accordion, { AccordionRef } from '../Accordion';
import InstallmentHistoryItem from './InstallmentHistoryItem';
import InstallmentPaymentCardType from './InstallmentPaymentCardType';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { getDueStatus } from '@/screens/LoanDetails/LoanDetails';
import { formatDateWithLocale } from '@/helpers/date-utils';

type InstallmentItemProps = {
  index: number;
  item: LoanSchedule & { dueDays?: number };
  isActive: boolean;
};

interface InstallmentStatusOrPaidAmountProps {
  isAccordionOpen: boolean;
}

const InstallmentStatusOrPaidAmount = (
  props: PropsWithChildren<InstallmentStatusOrPaidAmountProps>,
) => {
  const { layout, colors, gutters } = useTheme();
  const { isAccordionOpen, children } = props;

  return (
    <View style={[layout.rowHCenter, gutters.columnGap_5, layout.justifyEnd]}>
      {children}
      <FilledArrowIcon
        color={colors.dark}
        width={moderateScale(10)}
        height={moderateScale(10)}
        style={{
          transform: [{ rotate: !isAccordionOpen ? '180deg' : '0deg' }],
        }}
      />
    </View>
  );
};

const getPaymentChannel = (channel?: string) => {
  switch (channel) {
    case 'FABGATEWAY':
      return 'bank_card';
    case 'FAWRY':
      return 'fawry';
    default:
      return 'bank_card';
  }
};

const getPaymentChannelLogo = (channel?: string) => {
  switch (channel) {
    case 'FABGATEWAY':
      return 'masterCard';
    case 'FAWRY':
      return 'fawriLogo';
    default:
      return 'masterCard';
  }
};

const InstallmentItem = ({ index, item, isActive }: InstallmentItemProps) => {
  const { layout, borders, gutters, common, backgrounds, colors, fonts } =
    useTheme();
  const { t } = useTranslation(['loan']);
  const { isRTL } = useLanguageOrientation();

  const partialInstallmentAccordionRef = useRef<AccordionRef>(null);

  const [
    isPartialInstallmentAccordionOpen,
    setPartialInstallmentAccordionOpen,
  ] = useState(false);

  const handleToggleAccordion = () => {
    if (!partialInstallmentAccordionRef.current) return;

    partialInstallmentAccordionRef.current.toggleAccordion();
    setPartialInstallmentAccordionOpen(prev => !prev);
  };

  const statusColor = {
    DUE: colors.alertingOrange,
    GRACE_PERIOD: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primaryLime,
    FULLY_PAID: colors.primaryLime,
    UPCOMING: colors.grayLight,
  };

  const isPartialPayment = item?.paymentLoan?.length >= 1;
  const isFullyPaid =
    item?.paymentLoan?.length === 1 &&
    item?.paymentLoan[0]?.paymentStatus === 'FULLY_PAID';

  const ItemPress = isPartialPayment || isFullyPaid ? Pressable : View;

  const InstallmentStatusTag = () => (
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
              color: isActive ? statusColor[item?.status] : colors.primary,
            },
          ]}>
          {isActive ? getDueStatus(item, t) : t('fully_settled')}
        </BaseText>
        <InstallmentStatusIcon size={20} status={item?.status} />
      </View>
    </BaseText>
  );

  return (
    <ItemPress onPress={handleToggleAccordion}>
      <View
        style={[
          layout.relative,
          gutters.marginTop_12,
          layout.col,
          gutters.paddingHorizontal_15,
        ]}>
        <View style={[backgrounds.light, styles.boxShadow, borders.rounded_12]}>
          <View
            style={[
              layout.rowHCenter,
              isRTL && layout.rowReverse,
              layout.flex_1,
              gutters.padding_14,
              layout.justifyBetween,
            ]}>
            <View style={[gutters.marginHorizontal_5]}>
              <BaseText
                variant={TextVariant.M}
                textAlign={isRTL ? 'right' : 'left'}
                weight={TextWeight.Bold}>
                {formatDateWithLocale(item?.repaymentDate, isRTL)}
              </BaseText>
              {item?.status !== 'PAID' ? (
                <BaseText
                  variant={TextVariant.M}
                  textAlign={isRTL ? 'right' : 'left'}
                  color={'gray200'}>
                  {formatCurrency(Number(item?.totalRepayment))}{' '}
                </BaseText>
              ) : (
                <View
                  style={[layout.row, gutters.columnGap_5, layout.itemsCenter]}>
                  <CustomSuccessIcon
                    height={moderateScale(16)}
                    width={moderateScale(16)}
                  />
                  <BaseText
                    variant={TextVariant.M}
                    textAlign={isRTL ? 'right' : 'left'}
                    color={'gray200'}>
                    {t(
                      isPartialPayment && !isFullyPaid
                        ? 'make_payment.paid_in_increments'
                        : 'make_payment.paid_with',
                      {
                        cardType: t(
                          `make_payment.${getPaymentChannel(
                            item.paymentLoan[0]?.channel,
                          )}`,
                        ),
                      },
                    )}
                  </BaseText>
                </View>
              )}
            </View>
            <View
              style={[
                layout.flex_1,
                layout.justifyEnd,
                isRTL ? layout.itemsStart : layout.itemsEnd,
              ]}>
              {item?.status === InstallmentStatus.PAID ? (
                isPartialPayment ? (
                  <InstallmentStatusOrPaidAmount
                    isAccordionOpen={isPartialInstallmentAccordionOpen}>
                    <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                      {formatCurrency(item?.totalRepayment)}
                    </BaseText>
                  </InstallmentStatusOrPaidAmount>
                ) : (
                  <InstallmentPaymentCardType
                    amountPaid={
                      Number(item?.totalRepayment) -
                      Number(item?.remainingPaymentAmount)
                    }
                    cardType={getPaymentChannelLogo(
                      item?.paymentLoan[0]?.channel,
                    )}
                  />
                )
              ) : !isPartialPayment ? (
                <InstallmentStatusTag />
              ) : (
                <InstallmentStatusOrPaidAmount
                  isAccordionOpen={isPartialInstallmentAccordionOpen}>
                  <InstallmentStatusTag />
                </InstallmentStatusOrPaidAmount>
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
          {isPartialPayment && (
            <Accordion
              ref={partialInstallmentAccordionRef}
              style={[
                gutters.padding_14,
                gutters.paddingTop_0,
                gutters.rowGap_5,
              ]}>
              <View style={[common.divider, layout.fullWidth]} />
              <View style={[layout.fullWidth, gutters.rowGap_10]}>
                {item?.paymentLoan
                  ?.map((payment, _index) => (
                    <InstallmentHistoryItem
                      key={payment?.receiptNumber}
                      amountPaid={payment?.amount}
                      paymentDate={payment?.paymentDate}
                      index={_index + 1}
                      channel={payment?.channel}
                      paymentStatus={payment?.paymentStatus}
                    />
                  ))
                  ?.reverse()}
              </View>
            </Accordion>
          )}
        </View>
      </View>
    </ItemPress>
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
