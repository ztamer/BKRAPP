import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';
import Closure from '@/components/molecules/Closure';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { resetMakePaymentState } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import moment from 'moment-timezone';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';

const PaymentConfirmation = ({
  navigation,
}: UserLoansScreenProps<Pages.PAYMENT_CONFIRMATION>) => {
  const { common, layout, gutters, images, borders, backgrounds, fonts } =
    useTheme();
  const dispatch = useDispatch();
  const {
    loanId,
    loanInstallmentsToBePaid: paidInstallments,
    totalAmount,
  } = useLoanInstallments();
  const { t } = useTranslation(['loan']);

  const goBackToLoan = () => {
    navigation.navigate(Pages.LOANS_LIST);
  };

  useEffect(() => {
    dispatch(resetMakePaymentState());
  }, []);

  return (
    <SafeScreen style={[backgrounds.primaryLimeLight, layout.fullWidth]}>
      <View
        style={[
          layout.itemsCenter,
          layout.rowHCenter,
          layout.justifyCenter,
          gutters.paddingTop_40,
          gutters.marginTop_10,
        ]}>
        <TouchableOpacity
          onPress={goBackToLoan}
          style={[
            layout.absolute,
            layout.right0,
            layout.top0,
            gutters.padding_10,
            gutters.marginHorizontal_20,
            backgrounds.light,
            borders.rounded_40,
          ]}>
          <CloseIcon />
        </TouchableOpacity>
      </View>
      <ImageVariant
        style={[{ width: moderateScale(200), height: moderateScale(150) }]}
        source={images.paymentMethods.paymentSuccessful}
      />
      <View
        style={[
          gutters.rowGap_20,
          gutters.paddingVertical_20,
          backgrounds.light,
          layout.flex_1,
          borders.roundedTopEnd_40,
          borders.roundedTopStart_40,
        ]}>
        <View style={[gutters.rowGap_10, gutters.paddingHorizontal_20]}>
          <BaseText variant={TextVariant.H2}>
            {t('make_payment.payment_confirmation.payment_success')}
          </BaseText>
          <View style={[gutters.rowGap_10]}>
            <BaseText variant={TextVariant.M} style={[fonts.gray500]}>
              {t(
                'make_payment.payment_confirmation.payment_success_description_part1',
              )}
              <Text style={[fonts.bold, fonts.dark]}>
                {t(
                  'make_payment.payment_confirmation.payment_success_description_part2',
                )}
                {loanId}{' '}
              </Text>
              <Text style={[fonts.gray500]}>
                {t(
                  'make_payment.payment_confirmation.payment_success_description_part3',
                )}
              </Text>
            </BaseText>
          </View>

          <View style={[gutters.rowGap_5]}>
            <BaseText variant={TextVariant.M}>
              {t('make_payment.payment_confirmation.total_paid_amount')}
            </BaseText>
            <BaseText variant={TextVariant.H1}>
              {formatCurrency(totalAmount)}
            </BaseText>
          </View>
        </View>
        <View
          style={[common.dividerLarge, layout.fullWidth, gutters.marginTop_5]}
        />
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.rowGap_10,
            layout.flex_1,
            layout.justifyBetween,
          ]}>
          <View style={[gutters.rowGap_10]}>
            <BaseText variant={TextVariant.H3} style={[fonts.gray500]}>
              {t('make_payment.payment_confirmation.payment_breakdown')}
            </BaseText>
            <ScrollView
              style={[Dim.setMaxHeight(120)]}
              contentContainerStyle={[gutters.rowGap_5]}
              showsVerticalScrollIndicator={false}
              fadingEdgeLength={300}
              scrollEventThrottle={400}>
              {paidInstallments?.map((installment, index) => (
                <Closure
                  key={index}
                  label={t('make_payment.total_installments', {
                    date: moment(installment?.repaymentDate).format('DD MMM'),
                  })}
                  value={formatCurrency(installment?.loanRepayment)}
                />
              ))}
              <Closure
                label={t('make_payment.fees.early_payment_fee')}
                value={formatCurrency(1000)}
              />
              <Closure
                label={t('make_payment.payment_method')}
                value={'Bank card ****7899'}
              />
            </ScrollView>
          </View>
          <View style={[gutters.rowGap_10]}>
            <BaseButton
              onPress={goBackToLoan}
              label={t('make_payment.payment_confirmation.back_to_loan')}
              type={'darkPrimary'}
              width={'100%'}
              labelStyle={[{ color: '#C3D72D' }]}
            />
            <BaseButton
              onPress={() => {}}
              label={t('make_payment.payment_confirmation.download_receipt')}
              type={'primaryLight'}
              width={'100%'}
            />
          </View>
        </View>
      </View>
    </SafeScreen>
  );
};
export default PaymentConfirmation;
