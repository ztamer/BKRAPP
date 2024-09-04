import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { formatCurrency } from '@/helpers/utils';
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import PaymentSummary from '../PaymentSummary/PaymentSummary';

const MakePayment = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.MAKE_PAYMENT>) => {
  const { layout, gutters, common, images, fonts, colors } = useTheme();
  const { t } = useTranslation(['loan']);

  const { loanId, installmentsToBePaid } = route.params;
  const dispatch = useDispatch();

  const totalAmount = useMemo(
    () =>
      installmentsToBePaid?.reduce(
        (partialSum, installment) => partialSum + installment.loanRepayment,
        0,
      ),
    [installmentsToBePaid?.length],
  );
  const [paymentAmount, setPaymentAmount] = useState<string | undefined>(
    totalAmount?.toString(),
  );
  const handlePayBtn = () => {
    const initPaymentPayload = {
      amount: totalAmount,
    };
    dispatch(initiatePaymentAction(initPaymentPayload));
    navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
      loanId,
      installmentsToBePaid,
      totalAmount,
    });
  };
  return (
    <SafeScreen title={t('make_payment.title')} displayBackIcon>
      <View
        style={[
          gutters.paddingHorizontal_20,
          gutters.marginBottom_10,
          layout.flex_1,
          layout.justifyBetween,
        ]}>
        <View style={[gutters.rowGap_10]}>
          <View style={[gutters.rowGap_10]}>
            <View>
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('loan', { defaultValue: 'loan' })} #{loanId}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {t('make_payment.pay_upcoming_installment')}
              </BaseText>
            </View>
            <View style={[gutters.rowGap_10]}>
              <TextInput
                label={t('make_payment.enter_payment_amount')}
                keyboardType={'number-pad'}
                value={paymentAmount?.toString() as string}
                onChangeText={setPaymentAmount}
                isError={
                  paymentAmount
                    ? parseFloat(paymentAmount) > totalAmount
                    : false
                }
                currency
              />
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('make_payment.allowed_amount', {
                  x: formatCurrency(totalAmount),
                })}
              </BaseText>
            </View>
          </View>
          <View
            style={[
              common.dividerLarge,
              gutters.marginTop_20,
              layout.fullWidth,
            ]}
          />
          <PaymentSummary
            totalAmount={totalAmount}
            installmentsToBePaid={installmentsToBePaid}
          />
        </View>
        <View style={[layout.fullWidth, layout.itemsCenter, gutters.rowGap_10]}>
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.pay_with_card')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            disabled={
              paymentAmount ? parseFloat(paymentAmount) > totalAmount : false
            }
          />
          <View
            style={[layout.rowHCenter, layout.fullWidth, gutters.columnGap_10]}>
            <View
              style={[
                common.divider,
                {
                  width: 'auto',
                  flex: 0.8,
                  borderBottomColor: colors.gray100,
                },
              ]}
            />
            <BaseText variant={TextVariant.M}>
              {t('or', { ns: 'common' })}
            </BaseText>
            <View
              style={[
                common.divider,
                {
                  width: 'auto',
                  flex: 0.8,
                  borderBottomColor: colors.gray100,
                },
              ]}
            />
          </View>
          <BaseText variant={TextVariant.M}>
            {t('make_payment.pay_with_partner')}
          </BaseText>
          <View style={[layout.rowHCenter, gutters.columnGap_14]}>
            <ImageVariant source={images.paymentMethods.instaPayLogo} />
            <ImageVariant source={images.paymentMethods.fawriLogo} />
          </View>
          <BaseText
            variant={TextVariant.M}
            textAlign={'center'}
            style={[fonts.textUnderLine, fonts.primary, fonts.bold]}>
            {t('make_payment.learn_more')}
          </BaseText>
        </View>
      </View>
    </SafeScreen>
  );
};

export default MakePayment;
