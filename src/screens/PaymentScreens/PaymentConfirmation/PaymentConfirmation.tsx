import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { UserLoansScreenProps } from '@/types/navigation';
import { BaseText, ImageVariant } from '@/components/atoms';
import { Pages } from '@/enums/Pages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

const PaymentConfirmation = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.PAYMENT_CONFIRMATION>) => {
  const { layout, gutters, images, borders } = useTheme();
  const loanId = route.params?.itemId;
  const handleBackToInstallments = () => {
    navigation.navigate(Pages.LOAN_DETAILS, { itemId: loanId });
  };
  const handleDownloadReceipt = () => {
    LoggerService.log('handleDownloadReceipt ----->');
  };
  return (
    <BusinessProcessWrapper showLanguageButton={false} showBackButton={false}>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <View
          style={[
            layout.colVCenter,
            gutters.rowGap_12,
            gutters.marginVertical_16,
          ]}>
          <ImageVariant
            source={images.defaultImage}
            resizeMode={'contain'}
            style={[layout.itemsCenter, gutters.marginBottom_18]}
          />
          <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
            Your payment was successful!
          </BaseText>
          <BaseText variant={TextVariant.M}>
            Payment through card was completed!
          </BaseText>
        </View>
        <View style={[gutters.rowGap_14, gutters.marginBottom_24]}>
          <View style={[layout.row, layout.justifyBetween]}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              Installment due 20 February 2024
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              textAlign={'right'}>
              EGP 15,000
            </BaseText>
          </View>
          <View style={[layout.row, layout.justifyBetween]}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              Card number
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              textAlign={'right'}>
              xxxx 8456
            </BaseText>
          </View>
        </View>
        <View style={gutters.rowGap_12}>
          <BaseButton
            onPress={handleBackToInstallments}
            label={'Back to installments'}
            style={[
              gutters.marginVertical_5,
              borders.rounded_20,
              gutters.marginBottom_20,
            ]}
            width={moderateScale(330)}
            height={moderateScale(48)}
          />
          <BaseButton
            light
            onPress={handleDownloadReceipt}
            label={'Download receipt PDF'}
            style={[
              gutters.marginVertical_5,
              borders.rounded_20,
              gutters.marginBottom_20,
            ]}
            width={moderateScale(330)}
            height={moderateScale(48)}
          />
        </View>
      </View>
    </BusinessProcessWrapper>
  );
};
export default PaymentConfirmation;
