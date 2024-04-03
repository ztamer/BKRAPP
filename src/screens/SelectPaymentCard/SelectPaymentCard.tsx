import React from 'react';
import { View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { FilterButton } from '@/components/molecules';

export interface ICard {
  cardNumber: string;
  token: string;
}
const SelectPaymentCard = ({
  route,
}: UserLoansScreenProps<Pages.SELECT_PAYMENT_CARD>) => {
  const { layout, borders, gutters, common, fonts } = useTheme();
  const loanId = route.params?.paymentDetails;
  const savedCardsMock: ICard[] = [
    { cardNumber: 'XXXX 8456', token: 'azertyuikjhgsdfghjkl' },
    { cardNumber: 'XXXX 8226', token: 'azertyuikjhgsdfghjkl' },
  ];
  const handlePayBtn = () => {
    console.log('pay !');
  };
  const handleSelectCard = (item: ICard) => {
    console.log('Card !', item);
  };
  return (
    <SafeScreen title={'Choose payment card'} displayBackIcon>
      <View>
        <View style={[gutters.rowGap_12, gutters.marginVertical_16]}>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Loan #{loanId}
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            weight={TextWeight.Bold}
            textAlign={'left'}>
            Select payment method
          </BaseText>
        </View>
        {savedCardsMock.map((item, index) => (
          <FilterButton
            key={`card-${index}`}
            onSelect={() => handleSelectCard(item)}
            isSelected={index === 0}
            label={`Bank card ${item.cardNumber}`}
          />
        ))}

        <BaseText
          variant={TextVariant.M}
          textAlign={'left'}
          style={fonts.textUnderLine}>
          + Pay with another card
        </BaseText>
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
          label={'Pay'}
          width={moderateScale(320)}
          height={moderateScale(55)}
        />
      </View>
    </SafeScreen>
  );
};

export default SelectPaymentCard;
