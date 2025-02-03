import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { BottomSheetContainer, SafeScreen } from '@/components/template';
import { EmptyViewComponent } from '@/components/template/SafeScreen/SafeScreen';
import { CURRENCY } from '@/enums/Currencies';
import { Modals, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, SCREEN_HEIGHT } from '@gorhom/bottom-sheet';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import PaymentSummary from '../PaymentSummary/PaymentSummary';
import PartnersModal from './PartnersModal';
import { useFocusEffect } from '@react-navigation/native';

interface RegularPaymentContentProps {
  setPaymentAmount: (amount: string) => void;
  paymentAmount: string | undefined;
  totalAmountWithoutFees: number;
  isPaymentAmountValid: boolean;
}

const EarlySettlementContent = () => {
  const { backgrounds, layout, gutters, fonts, borders } = useTheme();
  const { t } = useTranslation(['loan']);
  const { selectedEarlySettlementDetails } = useLoanInstallments();
  return (
    <View
      style={[
        layout.rowHCenter,
        layout.justifyBetween,
        gutters.padding_10,
        borders.rounded_12,
        backgrounds.light,
        layout.crop,
        {
          shadowColor: '#003A3F',
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.15,
          shadowRadius: 20,
          elevation: 5,
        },
      ]}>
      <View>
        <BaseText
          variant={TextVariant.M}
          textAlign={'left'}
          style={[fonts.gray300]}>
          {t('make_payment.total_settlement_amount')}
        </BaseText>
        <View style={[layout.rowHCenter, gutters.columnGap_5]}>
          <BaseText
            style={[
              fonts.bold,
              fonts.textLeft,
              layout.selfStart,
              fonts.size_40,
            ]}>
            {formatCurrency(selectedEarlySettlementDetails?.totalAmount, true)}
          </BaseText>
          <BaseText
            style={[
              fonts.size_14,
              fonts.bold,
              layout.selfEnd,
              { lineHeight: moderateScale(35) },
            ]}>
            {CURRENCY.EGP}
          </BaseText>
        </View>
      </View>
      <ImageVariant
        source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
        resizeMode={'contain'}
        style={[layout.absolute, layout.right0]}
      />
    </View>
  );
};

const RegularPaymentContent = (props: RegularPaymentContentProps) => {
  const { gutters, fonts } = useTheme();
  const { t } = useTranslation(['loan']);
  const {
    setPaymentAmount,
    paymentAmount,
    totalAmountWithoutFees,
    isPaymentAmountValid,
  } = props;

  return (
    <View style={[gutters.rowGap_10]}>
      <TextInput
        label={t('make_payment.enter_payment_amount')}
        value={paymentAmount?.toString() as string}
        onChangeText={setPaymentAmount}
        isError={!isPaymentAmountValid}
        currency
      />
      <BaseText variant={TextVariant.M} style={[fonts.bodyGray2]}>
        {t('make_payment.allowed_amount', {
          x: formatCurrency(totalAmountWithoutFees),
        })}
      </BaseText>
    </View>
  );
};

const MakePayment = ({ navigation }: AppScreenProps<Pages.MAKE_PAYMENT>) => {
  const { layout, gutters, common, images, fonts, colors } = useTheme();
  const { t } = useTranslation(['loan']);
  const partnersModalRef = useRef<BottomSheetModal>(null);
  const {
    totalAmountWithoutFees,
    loanFees,
    loanId,
    isEarlySettlement,
    selectedEarlySettlementDetails,
  } = useLoanInstallments();

  const [paymentAmount, setPaymentAmount] = useState<string | undefined>(
    totalAmountWithoutFees?.toString(),
  );

  useFocusEffect(() => {
    setPaymentAmount(totalAmountWithoutFees?.toString());
  });

  const handlePayBtn = () => {
    if (isEarlySettlement) {
      const { totalAmount } = selectedEarlySettlementDetails || {};
      if (totalAmount) {
        const totlaAmountWithFees = totalAmount + loanFees;
        navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
          enteredPaymentAmount: totlaAmountWithFees?.toString(),
        });
      }
    } else if (paymentAmount) {
      const enteredPaymentAmount = (
        parseFloat(paymentAmount) + loanFees
      ).toString();
      navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
        enteredPaymentAmount,
      });
    }
  };

  const isPaymentAmountValid = paymentAmount
    ? parseFloat(paymentAmount) <= totalAmountWithoutFees &&
      parseFloat(paymentAmount) >= 1
    : false;

  return (
    <SafeScreen
      title={t('make_payment.title')}
      displayBackIcon
      customBackAction={() => {
        navigation.navigate(Pages.LOAN_DETAILS);
      }}>
      <View
        style={[gutters.marginBottom_10, layout.flex_1, layout.justifyBetween]}>
        <View style={[gutters.rowGap_20]}>
          <View style={[gutters.rowGap_10, gutters.paddingHorizontal_20]}>
            <View>
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('loan', { defaultValue: 'loan' })} #{loanId}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {t(
                  isEarlySettlement
                    ? 'make_payment.settle_loan_early'
                    : 'make_payment.pay_upcoming_installment',
                )}
              </BaseText>
            </View>
            {isEarlySettlement ? (
              <EarlySettlementContent />
            ) : (
              <RegularPaymentContent
                setPaymentAmount={setPaymentAmount}
                paymentAmount={paymentAmount}
                isPaymentAmountValid={isPaymentAmountValid}
                totalAmountWithoutFees={totalAmountWithoutFees}
              />
            )}
          </View>
          <View style={[common.dividerLarge, layout.fullWidth]} />
          <PaymentSummary
            paymentAmount={paymentAmount}
            containerStyle={[gutters.paddingHorizontal_20]}
          />
        </View>
        <View
          style={[
            layout.fullWidth,
            layout.itemsCenter,
            gutters.rowGap_10,
            gutters.paddingHorizontal_20,
          ]}>
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.pay_with_card')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            disabled={!isPaymentAmountValid}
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
          <TouchableOpacity
            onPress={() => partnersModalRef?.current?.present()}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'center'}
              style={[fonts.textUnderLine, fonts.primary, fonts.bold]}>
              {t('make_payment.learn_more')}
            </BaseText>
          </TouchableOpacity>
        </View>
      </View>
      <BottomSheetContainer
        name={Modals.PARTNERS_MODAL}
        ref={partnersModalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={() =>
          partnersModalRef &&
          partnersModalRef.current &&
          partnersModalRef.current.close()
        }
        snapPoints={[SCREEN_HEIGHT / 2.5, '50%']}>
        <PartnersModal onClose={() => partnersModalRef?.current?.dismiss()} />
      </BottomSheetContainer>
    </SafeScreen>
  );
};

export default MakePayment;
