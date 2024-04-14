import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { FilterButton } from '@/components/molecules';
import { useDispatch, useSelector } from 'react-redux';
import { makeOldCardPaymentAction } from '@/store/localStore/loanStore/action';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';

export interface ICard {
  cardNumber: string;
  token: string;
}
const SelectPaymentCard = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.SELECT_PAYMENT_CARD>) => {
  const { layout, borders, gutters, common, fonts } = useTheme();
  const loanId = route.params?.paymentDetails;
  const savedCardsMock: ICard[] = [
    { cardNumber: 'XXXX 8456', token: 'azertyuikjhgsdfghjkl' },
    { cardNumber: 'XXXX 8226', token: 'azertyuikjhgsdfghjkl' },
  ];
  const dispatch = useDispatch();
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const handlePayBtn = () => {
    console.log('pay !');
    if (intObjPayment) {
      const paymentPayload = {
        apiOperation: 'PAY',
        authentication: {
          transactionId: intObjPayment.id,
        },
        order: {
          amount: '93',
          currency: 'EGP',
          reference: '554354454646',
        },
        sourceOfFunds: {
          token: '5123458983702346',
        },
      };
      dispatch(makeOldCardPaymentAction(paymentPayload));
    }
  };
  const handleSelectCard = (item: ICard) => {
    console.log('Card !', item);
  };
  const handlePayWithNewCard = () => {
    if (intObjPayment && intObjPayment.id) {
      navigation.navigate(Pages.PAYMENT_PAGE, { sessionID: intObjPayment.id });
    }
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

        <TouchableOpacity onPress={handlePayWithNewCard}>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            style={fonts.textUnderLine}>
            + Pay with another card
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
          label={'Pay'}
          width={moderateScale(320)}
          height={moderateScale(55)}
        />
      </View>
    </SafeScreen>
  );
};

export default SelectPaymentCard;
