import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { useDispatch } from 'react-redux';
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';

const MakePayment = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.MAKE_PAYMENT>) => {
  const { layout, borders, gutters, common, images, backgrounds, fonts } =
    useTheme();
  const loanId = route.params?.paymentDetails;
  const [updateAmount, setUpdateAmount] = useState<boolean>(false);
  const dispatch = useDispatch();
  const handlePayBtn = () => {
    const initPaymentPayload = {
      amount: 75.0,
    };
    dispatch(initiatePaymentAction(initPaymentPayload));
    navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
      paymentDetails: 30000,
    });
  };
  const displayNewAmountSection = () => {
    setUpdateAmount(!updateAmount);
  };
  return (
    <SafeScreen title={'Make a payment'} displayBackIcon>
      <View style={layout.flex_1}>
        <View style={[gutters.marginBottom_18]}>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Loan #{loanId}
          </BaseText>
          <BaseText variant={TextVariant.H3} textAlign={'left'}>
            Pay upcoming installment
          </BaseText>
        </View>
        {updateAmount ? (
          <View style={gutters.rowGap_10}>
            <BaseText variant={TextVariant.M}>Pay another amount</BaseText>
            <TextInput keyboardType={'number-pad'} value={'200,000'} />
            <BaseText
              variant={TextVariant.M}
              color={'gray200'}
              textAlign={'center'}>
              Enter up to the maximum amount of the upcoming installment
            </BaseText>
          </View>
        ) : (
          <View
            style={[
              gutters.rowGap_10,
              gutters.marginBottom_18,
              backgrounds.light,
              borders.rounded_20,
              gutters.padding_12,
            ]}>
            <BaseText variant={TextVariant.M} textAlign={'left'}>
              15 February 2024
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              Amount: EGP 15,000
            </BaseText>
          </View>
        )}

        <TouchableOpacity onPress={displayNewAmountSection}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Or{' '}
            <BaseText variant={TextVariant.M} style={fonts.textUnderLine}>
              {updateAmount
                ? 'pay the whole installment'
                : 'pay another amount'}
            </BaseText>
          </BaseText>
        </TouchableOpacity>
        <View style={[gutters.marginVertical_24, common.divider]} />

        <View style={[gutters.rowGap_14, gutters.marginBottom_24]}>
          <BaseText
            variant={TextVariant.H3}
            weight={TextWeight.Bold}
            textAlign={'left'}>
            Payment summary
          </BaseText>
          <View style={[layout.row, layout.justifyBetween]}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              Total amount
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              textAlign={'right'}>
              15,000 EGP
            </BaseText>
          </View>
        </View>
        <BaseButton
          onPress={handlePayBtn}
          width={moderateScale(320)}
          height={moderateScale(55)}
          label={'Make a payment'}
          type={'darkPrimary'}
          labelStyle={[{ color: '#C3D72D' }]}
          withShadow
        />
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_18,
            layout.itemsCenter,
          ]}>
          <View style={[common.divider, { width: moderateScale(150) }]} />
          <BaseText variant={TextVariant.M}>Or</BaseText>
          <View style={[common.divider, { width: moderateScale(150) }]} />
        </View>
        <View style={gutters.rowGap_10}>
          <BaseText variant={TextVariant.M} textAlign={'center'}>
            Pay with one of our partners&#39; services
          </BaseText>
          <View
            style={[layout.row, layout.justifyCenter, gutters.columnGap_14]}>
            <ImageVariant source={images.paymentMethods.instaPayLogo} />
            <ImageVariant source={images.paymentMethods.fawriLogo} />
          </View>
          <BaseText
            variant={TextVariant.M}
            textAlign={'center'}
            style={[fonts.textUnderLine, fonts.primary, fonts.bold]}>
            learn More About Our Partners
          </BaseText>
        </View>
      </View>
    </SafeScreen>
  );
};

export default MakePayment;
