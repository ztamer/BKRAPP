import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import React, { ReactNode, useRef } from 'react';
import { formatCurrency, formatNumber } from '@/helpers/utils';
import { useSelector } from 'react-redux';
import {
  getCalculatorSelector,
  getLoanRequestSelector,
} from '@/store/localStore/loanStore/selectors';
import { moderateScale } from '@/helpers/dim';
import { InfoIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BaseText } from '@/components/atoms';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export default function LoanDetailsItem({
  separator,
}: {
  separator?: ReactNode;
}) {
  const { layout, gutters, fonts, colors } = useTheme();
  const { t } = useTranslation(['process', 'loan']);
  const { isRTL } = useLanguageOrientation();

  const TotalAmountModalRef = useRef<BottomSheetModal>(null);
  const infoModalRef = useRef<BottomSheetModal>(null);

  const loanRequest = useSelector(getLoanRequestSelector);
  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const amountApplied: number = loanRequest?.principalApprovedAmount ?? 0;
  const adminFeesAmount: number = loanRequest?.adminFeesAmount ?? 0;
  const tenorApplied: number = loanRequest?.term ?? 0;
  const expectedInstallment: number = loanRequest?.installmentAmount ?? 0;
  const interestRate: number = loanRequest?.interestRate ?? 0;
  const fee = calculatorConfigSelecor?.factors.filter(
    factor => factor?.name === 'FEES_PERCENTAGE',
  )?.[0]?.value;
  const parsedFee = (() => {
    if (fee) {
      return (Number.parseFloat(fee as string) * 100).toString();
    }
    return '0';
  })();

  const handleTotalAmountInfo = () => {
    TotalAmountModalRef?.current?.present();
  };

  const handleIntersetRate = () => {
    infoModalRef?.current?.present();
  };

  if (!amountApplied) {
    return null;
  }

  return (
    <>
      <View style={styles.container}>
        <View
          style={[
            styles.row,
            isRTL && layout.rowReverse,
            { marginBottom: moderateScale(14) },
          ]}>
          <Text style={styles.headerText}>{t('LOAN_DETAILS.title')}</Text>
        </View>

        <View>
          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <Text style={styles.labelDetails}>
              {t('LOAN_DETAILS.REQUESTED_LOAN_AMOUNT')}
            </Text>
            <Text style={styles.value}>
              {formatCurrency(amountApplied, true)} {t('loan:EGP')}
            </Text>
          </View>

          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <Text style={styles.labelDetails}>
              {t('LOAN_DETAILS.ADMIN_FEE')} ({parsedFee}%)
            </Text>
            <Text style={styles.value}>
              {formatCurrency(adminFeesAmount, true)} {t('loan:EGP')}
            </Text>
          </View>

          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <View
              style={[
                layout.row,
                gutters.columnGap_5,
                isRTL && layout.rowReverse,
              ]}>
              <Text style={styles.labelDetails}>
                {t('LOAN_DETAILS.TOTAL_LOAN_AMOUNT')}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  handleTotalAmountInfo();
                }}
                style={[{ alignSelf: 'center' }]}>
                <InfoIcon height={15} width={15} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.valueDetails}>
              {formatCurrency(adminFeesAmount + amountApplied, true)} {t('loan:EGP')}
            </Text>
          </View>

          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <View
              style={[
                layout.row,
                gutters.columnGap_5,
                isRTL && layout.rowReverse,
              ]}>
              <Text style={styles.labelDetails}>
                {t('LOAN_DETAILS.INTEREST_RATE')}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  handleIntersetRate();
                }}
                style={{ alignSelf: 'center' }}>
                <InfoIcon height={15} width={15} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.valueDetails}>
              {formatNumber(interestRate * 100)}%
            </Text>
          </View>

          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <Text style={styles.labelDetails}>
              {t('LOAN_DETAILS.LOAN_DURATION')}
            </Text>
            <Text style={styles.valueDetails}>
              {formatNumber(tenorApplied)} {t('LOAN_DETAILS.MONTHS')}
            </Text>
          </View>

          <View style={[styles.row, isRTL && layout.rowReverse]}>
            <Text style={styles.label}>
              {t('LOAN_DETAILS.MONTHLY_INSTALMENT')}
            </Text>
            <Text style={styles.valueDetails}>
              {formatCurrency(expectedInstallment, true)} {t('loan:EGP')}
            </Text>
          </View>
        </View>

        {/* TODO: move to components */}
        <BottomSheetContainer
          name={Modals.INFORMATION_MODAL}
          ref={infoModalRef}
          enableDismissOnClose
          indicatorStyle={{ backgroundColor: '#DEEBED' }}
          backDropColor={'black'}
          onDismiss={() => {}}
          snapPoints={['35%']}>
          <CombinedHeaderLayout
            actionText={t('loan:SimulatorScreen.Indicative_Interest_Rate')}
            isLoading={false}
            handleClose={() => infoModalRef?.current?.close()}>
            <View style={gutters.marginHorizontal_16}>
              <BaseText
                style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
                {t('LOAN_DETAILS.ACTUAL_INTEREST_RATE')}
              </BaseText>
              <BaseText
                style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
                {t('LOAN_DETAILS.RATE_APPLIED')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetContainer>

        {/* TODO: move to components */}
        <BottomSheetContainer
          name={Modals.INFORMATION_MODAL}
          ref={TotalAmountModalRef}
          indicatorStyle={{ backgroundColor: '#DEEBED' }}
          enableDismissOnClose
          backDropColor={'black'}
          onDismiss={() => {}}
          snapPoints={['45%']}>
          <CombinedHeaderLayout
            actionText={t('loan:SimulatorScreen.Total_Amount')}
            isLoading={false}
            handleClose={() => TotalAmountModalRef?.current?.close()}>
            <View style={gutters.marginHorizontal_16}>
              <BaseText
                style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
                {t('LOAN_DETAILS.AMOUNT_ADJUSTED')}{' '}
                <Text style={[fonts.bold, { color: 'black' }]}>
                  {parsedFee}%
                </Text>
                {'\n'}
              </BaseText>
              <BaseText
                style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
                {t('LOAN_DETAILS.LOAN_EXAMPLE')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetContainer>
      </View>

      {separator || (
        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(20),
    flexDirection: 'column',
    columnGap: 2,
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelDetails: {
    color: '#666',
    fontSize: 16,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  valueDetails: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: I18nManager.isRTL ? 'left' : 'right',
  },
  label: {
    fontSize: 16,
    color: '#666',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: I18nManager.isRTL ? 'left' : 'right',
  },
});
