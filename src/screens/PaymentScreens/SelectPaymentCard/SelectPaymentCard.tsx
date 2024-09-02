import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import DetailsSection from '@/screens/LoanDetails/DetailsSection';
import { makeOldCardPaymentAction } from '@/store/localStore/loanStore/action';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export interface ICard {
  cardNumber: string;
  token: string;
  name: string;
  default: boolean;
}

const SelectPaymentCard = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.SELECT_PAYMENT_CARD>) => {
  const { borders, layout, gutters, common, fonts, backgrounds } = useTheme();
  const loanId = route.params?.loanId;
  const { t } = useTranslation(['loan', 'common']);
  const savedCardsMock: ICard[] = [
    {
      cardNumber: 'xxxx 8456',
      name: 'Visa card',
      default: true,
      token: 'azertyuikjhgsdfghjkl',
    },
    {
      cardNumber: 'xxxx 1024',
      token: 'azertyuikjhgsdfghjkl',
      name: 'Personal expenses card',
      default: false,
    },
  ];
  const summaryPaymentAccordionRef = useRef<AccordionRef>(null);
  const [isPaymentSummaryAccordionOpen, setPaymentSummaryAccordionOpen] =
    useState(true);
  const dispatch = useDispatch();
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const handlePayBtn = () => {
    if (intObjPayment) {
      const paymentPayload = {
        apiOperation: 'PAY',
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

  const handlePayWithNewCard = () => {
    if (intObjPayment) {
      navigation.navigate(Pages.PAYMENT_PAGE);
    }
  };

  const handleToggleAccordion = () => {
    if (summaryPaymentAccordionRef.current) {
      summaryPaymentAccordionRef.current.toggleAccordion(); // This calls the toggleAccordion method inside the Accordion
      setPaymentSummaryAccordionOpen(_prev => !_prev);
    }
  };

  return (
    <SafeScreen title={'Choose payment card'} displayBackIcon>
      <View style={[gutters.marginBottom_10, layout.flex_1, gutters.rowGap_20]}>
        <View>
          <View
            style={[
              gutters.rowGap_12,
              gutters.marginVertical_16,
              gutters.paddingHorizontal_10,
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
          <View style={[gutters.rowGap_10]}>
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
                            gutters.paddingHorizontal_10,
                            gutters.paddingVertical_0,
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
              style={[gutters.paddingHorizontal_10]}>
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
            gutters.paddingHorizontal_10,
          ]}>
          <View style={[gutters.rowGap_10]}>
            <TouchableOpacity onPress={handleToggleAccordion}>
              <DetailsSection
                title={t('make_payment.payment_summary')}
                isAccordionOpen={isPaymentSummaryAccordionOpen}
              />
            </TouchableOpacity>
            <Accordion
              ref={summaryPaymentAccordionRef}
              defaultOpen
              style={[gutters.rowGap_5, layout.itemsStart]}>
              <View
                style={[
                  layout.rowHCenter,
                  layout.fullWidth,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                  {t('make_payment.total_installments', {
                    nbInstallments: 3,
                    date: '20 Feb',
                  })}
                </BaseText>
                <BaseText weight={TextWeight.Bold} variant={TextVariant.H3}>
                  1312 EGP
                </BaseText>
              </View>
              <View style={[common.divider, layout.fullWidth]} />
              <View
                style={[
                  layout.rowHCenter,
                  layout.fullWidth,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                  {t('make_payment.total_amount')}
                </BaseText>
                <BaseText weight={TextWeight.Bold} variant={TextVariant.H2}>
                  1312 EGP
                </BaseText>
              </View>
            </Accordion>
          </View>
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.confirm_payment')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
          />
        </View>
        {/* <BaseButton
          style={[borders.rounded_24, gutters.marginHorizontal_20]}
          onPress={handlePayBtn}
          label={'Pay'}
          width={moderateScale(320)}
          height={moderateScale(55)}
        /> */}
      </View>
    </SafeScreen>
  );
};

export default SelectPaymentCard;
