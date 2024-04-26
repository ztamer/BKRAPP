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
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';
import { useDispatch } from 'react-redux';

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
      apiOperation: 'INITIATE_CHECKOUT',
      interaction: {
        operation: 'PURCHASE',
        merchant: {
          name: 'Test',
          address: {
            line1: '200 Sample St',
            line2: '1234 Example Town',
          },
        },
      },
      order: {
        currency: 'EGP',
        id: '0000774',
        amount: 75.0,
        description: 'ordered goods',
      },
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
        <View style={[gutters.rowGap_10, gutters.marginBottom_18]}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Pay upcoming installment
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Loan #{loanId}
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
            variant={TextVariant.M}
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
              EGP 15,000
            </BaseText>
          </View>
        </View>
        <BaseButton
          style={[borders.rounded_24, gutters.marginHorizontal_20]}
          onPress={handlePayBtn}
          label={'Pay with card'}
          width={moderateScale(320)}
          height={moderateScale(55)}
        />
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_24,
          ]}>
          <View style={[common.divider, { width: moderateScale(150) }]} />
          <BaseText variant={TextVariant.M}>Or</BaseText>
          <View style={[common.divider, { width: moderateScale(150) }]} />
        </View>
        <View style={gutters.rowGap_10}>
          <BaseText variant={TextVariant.M} textAlign={'center'}>
            Pay with one of our partners
          </BaseText>
          <View
            style={[layout.row, layout.justifyCenter, gutters.columnGap_14]}>
            <ImageVariant source={images.paymentMethods.fawriLogo} />
            <ImageVariant source={images.paymentMethods.instaPayLogo} />
          </View>
          <BaseText
            variant={TextVariant.M}
            textAlign={'center'}
            style={fonts.textUnderLine}>
            Know more about partners
          </BaseText>
        </View>
      </View>
    </SafeScreen>
  );
};

export default MakePayment;
