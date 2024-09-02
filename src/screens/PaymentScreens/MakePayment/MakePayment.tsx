import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';

const MakePayment = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.MAKE_PAYMENT>) => {
  const { layout, gutters, common, images, fonts, colors } = useTheme();
  const { t } = useTranslation(['loan']);
  const loanId = route.params?.loanId;
  const dispatch = useDispatch();
  const handlePayBtn = () => {
    const initPaymentPayload = {
      amount: 75.0,
    };
    dispatch(initiatePaymentAction(initPaymentPayload));
    navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
      loanId: 30000,
    });
  };
  return (
    <SafeScreen title={'Make a payment'} displayBackIcon>
      <View
        style={[
          gutters.paddingHorizontal_10,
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
                value={'200,000'}
                rightAccessory={() => (
                  <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                    EGP
                  </BaseText>
                )}
              />
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('make_payment.allowed_amount', { x: 100 })}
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
          <View>
            <View>
              <BaseText variant={TextVariant.H3}>
                {t('make_payment.payment_summary')}
              </BaseText>
              <View style={[layout.rowHCenter, layout.justifyBetween]}>
                <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                  {t('make_payment.total_amount')}
                </BaseText>
                <BaseText weight={TextWeight.Bold} variant={TextVariant.H2}>
                  1312 EGP
                </BaseText>
              </View>
            </View>
          </View>
        </View>
        <View style={[layout.fullWidth, layout.itemsCenter, gutters.rowGap_10]}>
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.pay_with_card')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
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
