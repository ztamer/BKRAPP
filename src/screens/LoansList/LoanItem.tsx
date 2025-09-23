import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import {
  ArrowLineIcon,
  BackArrowIcon,
  InstallmentStatusIcon,
} from '@/components/atoms/Icons';
import Stepper, { StepsProp } from '@/components/molecules/Stepper';
import { Dim, moderateScale } from '@/helpers/dim';
import { formatCurrency, formatNumber } from '@/helpers/utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { getLoanItemAction } from '@/store/localStore/loanStore/action';
import { DetailedFinanceRequest } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { InstallmentStatus } from '@/types/schemas/InstallmentStatus';
import { useTranslation } from 'react-i18next';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useDispatch } from 'react-redux';
import 'moment/locale/ar';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';

type LoanItemProps = {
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

export const RenderLoanItem = ({
  item,
  onPressViewDetails,
  itemStyle,
}: {
  item: DetailedFinanceRequest;
  onPressViewDetails: () => void;
  itemStyle?: StyleProp<ViewStyle>;
}) => {
  const dispatch = useDispatch();
  const { gutters } = useTheme();
  const loansSteps: StepsProp = Array.from({
    length: item?.loans[0]?.loanSchedule?.length ?? 0,
  }).map((_, index) => ({
    status:
      index + 1 <=
      (item?.loans[0]?.loanSchedule?.length ?? 0) - (item?.monthsRemaining ?? 0)
        ? 'current'
        : 'future',
  }));

  return (
    <LoanItem
      key={item?.loans[0]?.financeReqId}
      itemData={{
        ...item,
        paidInstallments:
          (item?.loans[0]?.loanSchedule?.length ?? 0) -
          (item?.monthsRemaining ?? 0),
        totalInstallments: item?.loans[0]?.loanSchedule?.length,
        loansSteps,
      }}
      showDetails={itemData => {
        if (!itemData) return;
        dispatch(getLoanItemAction(itemData));
        onPressViewDetails();
      }}
      stepper={loansSteps}
      itemStyle={[gutters.marginHorizontal_0, itemStyle]}
    />
  );
};

const LoanItem = ({
  disableDetails,
  showDetails,
  stepper,
  itemStyle,
  itemData,
}: LoanItemProps) => {
  const { layout, fonts, backgrounds, gutters, borders, colors } = useTheme();
  const { t } = useTranslation(['loan']);
  const { isRTL } = useLanguageOrientation();
  const {
    nextRepaymentAmount: dueAmount,
    nextRepaymentDate: dueDate,
    paidInstallments,
    totalInstallments,
    totalPaid: paidAmount,
    currentStatus: status,
  } = itemData;

  const isActive = itemData?.loans[0]?.active;

  const statusColor = {
    DUE: colors.alertingOrange,
    GRACE_PERIOD: colors.alertingOrange,
    OVERDUE: colors.red600,
    PARTIALLY_PAID: colors.alertingOrange,
    PAID: colors.primary,
    FULLY_PAID: colors.primary,
    UPCOMING: colors.grayLight,
  };

  const getDueStatus = () => {
    switch (status) {
      case InstallmentStatus.OVERDUE:
        return `${t('overdue')} ${formatNumber(
          Math.abs(itemData?.dueDays ?? 0),
        )} ago`;
      case InstallmentStatus.DUE:
      case InstallmentStatus.GRACE_PERIOD:
        return `${t('due')} ${t('in_x', {
          x: formatNumber(Math.abs(itemData?.dueDays ?? 0)),
        })} `;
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
        borders.rounded_20,
        gutters.paddingBottom_5,
        backgrounds.light,
        styles.container,
        { height: LIST_ITEM_HEIGHT },
        layout.justifyBetween,
        gutters.padding_15,
        layout.crop,
        { overflow: 'hidden' },
        itemStyle,
      ]}>
      <View
        style={[
          layout.col,
          gutters.rowGap_10,
          layout.justifyBetween,
          gutters.marginBottom_10,
        ]}>
        <View
          style={[
            isRTL ? layout.rowReverse : layout.row,
            gutters.columnGap_5,
            layout.justifyEnd,
          ]}>
          <View
            style={[
              isRTL ? layout.rowReverse : layout.row,
              layout.itemsCenter,
              gutters.columnGap_5,
            ]}>
            <BaseText
              variant={TextVariant.M}
              style={[
                fonts.bold,
                { color: isActive ? statusColor[status] : colors.primary },
              ]}>
              {isActive ? getDueStatus() : t('fully_settled')}
            </BaseText>
            <InstallmentStatusIcon size={20} status={status} />
          </View>
        </View>
        <View
          style={[
            isRTL ? layout.colReverse : layout.col,
            layout.justifyBetween,
          ]}>
          <View
            style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
            <BaseText variant={TextVariant.H3}>
              {formatCurrency(dueAmount)}
            </BaseText>
            <BaseText variant={TextVariant.H3}>
              {formatDateWithLocale(dueDate, isRTL)}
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
        <Stepper isLoanCard steps={stepper} />
        <View
          style={{
            flexDirection: isRTL ? 'row-reverse' : 'row',
            alignItems: 'flex-end',
            columnGap: 5,
          }}>
          <Text
            style={{
              fontFamily: isRTL
                ? FontFamilyTypeAR.primaryBold
                : FontFamilyTypeEN.primaryBold,
              color: '#2C2C2C',
            }}>
            {formatNumber(paidInstallments)} {t('loan_details.of')}{' '}
            {formatNumber(totalInstallments)}
          </Text>
          <Text
            style={[
              gutters.paddingTop_5,
              {
                fontFamily: isRTL
                  ? FontFamilyTypeAR.primary
                  : FontFamilyTypeEN.primary,
                color: '#565656',
              },
            ]}>
            {t('loan_details.installments_paid')?.toLowerCase()} (
            {formatCurrency(paidAmount, true)} {t('loan_details.EGP/mo')})
          </Text>
        </View>
      </View>

      <View
        style={{
          flex: 1,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        }}>
        {!disableDetails && (
          <TouchableOpacity
            onPress={() => {
              if (itemData) showDetails(itemData);
            }}
            style={[
              layout.rowHCenter,
              isRTL && layout.rowReverse,
              gutters.columnGap_5,
            ]}>
            <BaseText
              variant={TextVariant.M}
              style={[fonts.bold, { color: fonts.textPrimary.color }]}>
              {t('loan_details.title')}
            </BaseText>
            {isRTL ? (
              <BackArrowIcon
                width={moderateScale(18)}
                height={moderateScale(18)}
                color={fonts.textPrimary.color}
              />
            ) : (
              <ArrowLineIcon
                width={moderateScale(22)}
                height={moderateScale(22)}
                fill={fonts.textPrimary.color}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    shadowColor: '#003A3F26',
    shadowOffset: { width: 1, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 40,
  },
});

export default LoanItem;
