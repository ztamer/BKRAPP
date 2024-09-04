import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import {
  ArrowLineIcon,
  DeleteBinIcon,
  InstallmentStatusIcon,
} from '@/components/atoms/Icons';
import Stepper, { StepsProp } from '@/components/molecules/Stepper';
import { Dim, moderateScale } from '@/helpers/dim';
import { formatCurrency, isRTL } from '@/helpers/utils';
import { DetailedFinanceRequest } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import moment from 'moment-timezone';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { RectButton, Swipeable } from 'react-native-gesture-handler';

type AnimatedInterpolation = ReturnType<Animated.Value['interpolate']>;

type LoanItemProps = {
  disableSwipe?: boolean;
  deleteItem?: () => void;
  showDetails: (loanItem?: DetailedFinanceRequest) => void;
  disableDetails?: boolean;
  stepper?: any;
  itemStyle?: StyleProp<ViewStyle>;
  itemData: DetailedFinanceRequest & {
    paidInstallments: number;
    totalInstallments: number;
    loansSteps: StepsProp;
  };
};
export const LIST_ITEM_HEIGHT = Dim.getDimension(200);
const SIDE_BUTTON_WIDTH = Dim.getHorizontalDimension(70);
const LoanItem = ({
  deleteItem,
  disableSwipe,
  disableDetails,
  showDetails,
  stepper,
  itemStyle,
  itemData,
}: LoanItemProps) => {
  const { layout, fonts, backgrounds, gutters, borders, colors } = useTheme();
  const { t } = useTranslation(['loan']);
  const {
    nextRepaymentAmount: dueAmount,
    nextRepaymentDate: dueDate,
    paidInstallments,
    totalInstallments,
    totalPaid: paidAmount,
    currentStatus: status,
  } = itemData;

  const isActive = useMemo(
    () => itemData?.loans[0]?.active,
    [itemData?.loans[0]?.active],
  );
  const renderRightActions = (progress: AnimatedInterpolation) => {
    const trans = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [isRTL ? -SIDE_BUTTON_WIDTH : SIDE_BUTTON_WIDTH, 0],
      extrapolate: 'clamp',
    });
    return (
      <RectButton onPress={deleteItem} style={[{ width: SIDE_BUTTON_WIDTH }]}>
        <Animated.View
          style={[
            borders.rounded_8,
            layout.center,
            backgrounds.gray100,
            gutters.marginLeft_10,
            layout.flex_1,
            {
              transform: [{ translateX: trans }],
            },
          ]}>
          <DeleteBinIcon />
        </Animated.View>
      </RectButton>
    );
  };

  const statusColor = {
    DUE: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primary,
    FULLY_PAID: colors.primary,
    UPCOMING: colors.grayLight,
  };

  const getDueStatus = () => {
    switch (status) {
      case InstallmentStatus.OVERDUE:
        return `${t('overdue')} ${Math.abs(itemData?.dueDays ?? 0)} ago`;
      case InstallmentStatus.DUE:
        return `${t('due')} ${t('in')} ${Math.abs(itemData?.dueDays ?? 0)}d`;
      case InstallmentStatus.UPCOMING:
        return t('upcoming');
      case InstallmentStatus.PAID:
        return t('paid');
      default:
        return 'N/A'; // Handle unexpected status values
    }
  };

  return (
    <Swipeable
      containerStyle={[gutters.padding_5, gutters.paddingHorizontal_20]}
      {...(!disableSwipe &&
        (isRTL
          ? { renderLeftActions: renderRightActions }
          : { renderRightActions }))}>
      <View
        style={[
          borders.rounded_20,
          backgrounds.light,
          styles.container,
          { height: LIST_ITEM_HEIGHT },
          layout.justifyBetween,
          gutters.padding_15,
          layout.crop,
          itemStyle,
        ]}>
        <View style={[layout.col, gutters.rowGap_10, layout.justifyBetween]}>
          <View
            style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
            <BaseText variant={TextVariant.M}>
              #{itemData?.loans[0]?.financeReqId}
            </BaseText>
            <View style={[layout.row, gutters.columnGap_5]}>
              <BaseText
                variant={TextVariant.M}
                style={[
                  fonts.bold,
                  { color: isActive ? statusColor[status] : colors.primary },
                ]}>
                {isActive ? getDueStatus() : 'Fully Settled'}
              </BaseText>
              <InstallmentStatusIcon size={20} status={status} />
            </View>
          </View>
          <View style={[layout.col, layout.justifyBetween]}>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.H3}>
                {formatCurrency(dueAmount)}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {moment(dueDate).format('DD MMM YYYY')}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M}>
                {t('loan_details.due_amount')}
              </BaseText>
              <BaseText variant={TextVariant.M}>
                {t('loan_details.due_date')}
              </BaseText>
            </View>
          </View>
        </View>
        <View>
          <Stepper steps={stepper} />
          <Text
            style={[
              gutters.paddingTop_5,
              { textAlign: 'left', color: '#565656' },
            ]}>
            <Text style={{ fontWeight: 'bold', color: '#2C2C2C' }}>
              {paidInstallments} of {totalInstallments}
            </Text>{' '}
            {t('loan_details.installments_paid')?.toLowerCase()} (
            {formatCurrency(paidAmount, true)} EGP/mo.)
          </Text>
        </View>

        {!disableDetails && (
          <TouchableOpacity
            onPress={() => {
              if (itemData) showDetails(itemData);
            }}
            style={[layout.row, gutters.columnGap_5]}>
            <BaseText
              variant={TextVariant.M}
              style={[fonts.bold, { color: fonts.textPrimary.color }]}>
              {t('loan_details.title')}
            </BaseText>
            <ArrowLineIcon
              width={moderateScale(22)}
              height={moderateScale(22)}
              fill={fonts.textPrimary.color}
            />
          </TouchableOpacity>
        )}
      </View>
    </Swipeable>
  );
};
const styles = StyleSheet.create({
  container: {
    shadowColor: '#006A73',
    shadowOffset: { width: 0, height: 28 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 2,
  },
});
export default LoanItem;
