import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import PaymentSummary from '../PaymentSummary/PaymentSummary';

export interface ICard {
  cardNumber: string;
  token: string;
  name: string;
  default: boolean;
}

const SelectPaymentCard = ({
  navigation,
}: UserLoansScreenProps<Pages.SELECT_PAYMENT_CARD>) => {
  const { borders, layout, gutters, common, fonts, backgrounds } = useTheme();
  const { loanId } = useLoanInstallments();
  const { t } = useTranslation(['loan', 'common']);
  const savedCardsMock: ICard[] = [
    {
      cardNumber: 'xxxx 8456',
      name: 'Visa card',
      default: true,
      token: 'azertyuikjhgsdfdghjkl',
    },
    {
      cardNumber: 'xxxx 1024',
      token: 'azertyuikjhgsdfghjkl',
      name: 'Personal expenses card',
      default: false,
    },
  ];

  // const dispatch = useDispatch();
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const handlePayBtn = () => {
    Alert.alert(
      'Not available',
      'Payment with saved cards is not yet implemented, use Pay with another card option instead.',
    );
    // if (intObjPayment) {
    //   const paymentPayload = {
    //     apiOperation: 'PAY',
    //     order: {
    //       amount: '93',
    //       currency: 'EGP',
    //       reference: '554354454646',
    //     },
    //     sourceOfFunds: {
    //       token: '5123458983702346',
    //     },
    //   };
    //   dispatch(makeOldCardPaymentAction(paymentPayload));
    // }
  };

  const handlePayWithNewCard = () => {
    if (intObjPayment) {
      navigation.navigate(Pages.PAYMENT_PAGE);
    }
  };

  return (
    <SafeScreen title={t('make_payment.pay_with_card')} displayBackIcon>
      <View style={[gutters.marginBottom_10, layout.flex_1, gutters.rowGap_20]}>
        <View>
          <View
            style={[
              gutters.rowGap_12,
              gutters.marginVertical_16,
              gutters.paddingHorizontal_20,
            ]}>
            <View>
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('loan', { defaultValue: 'loan' })} #{loanId}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {t('make_payment.select_card')}
              </BaseText>
            </View>
          </View>
          <View style={[gutters.rowGap_20]}>
            <AnimatedSelect<string>
              defaultValue={savedCardsMock[0]?.cardNumber}
              renderCustomComponent={({ label, value }) => {
                const isDefault = savedCardsMock?.find(
                  item => item?.cardNumber === value,
                )?.default;
                return (
                  <View>
                    <View style={[layout.rowHCenter, gutters.columnGap_5]}>
                      <BaseText variant={TextVariant.M} style={[fonts.bold]}>
                        {label}
                      </BaseText>
                      {isDefault && (
                        <View
                          style={[
                            backgrounds.primaryLimeDark,
                            borders.rounded_24,
                            gutters.paddingVertical_1,
                            gutters.paddingHorizontal_10,
                          ]}>
                          <BaseText
                            variant={TextVariant.M}
                            style={[fonts.primaryLime]}>
                            Default
                          </BaseText>
                        </View>
                      )}
                    </View>
                    <BaseText variant={TextVariant.M}>
                      {t('make_payment.ends_with', { cardNumber: value })}
                    </BaseText>
                  </View>
                );
              }}
              options={savedCardsMock?.map(item => ({
                label: item?.name,
                value: item?.cardNumber,
              }))}
              onChange={selectedValue => {
                console.info('selectedValue', selectedValue);
              }}
            />
            <TouchableOpacity
              onPress={handlePayWithNewCard}
              style={[gutters.paddingHorizontal_20]}>
              <View style={[layout.rowHCenter, gutters.columnGap_5]}>
                <BaseText variant={TextVariant.M}>
                  {t('or', { ns: 'common' })}
                </BaseText>
                <BaseText
                  variant={TextVariant.M}
                  textAlign={'left'}
                  style={[fonts.textUnderLine, fonts.primary, fonts.bold]}>
                  {t('make_payment.pay_with_another_card')}
                </BaseText>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={[common.dividerLarge, layout.fullWidth]} />
        <View
          style={[
            layout.justifyBetween,
            layout.flex_1,
            gutters.paddingHorizontal_20,
          ]}>
          <PaymentSummary />
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.confirm_payment')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[fonts.primaryLime]}
            withShadow
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default SelectPaymentCard;
