import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { TickIcon } from '@/components/atoms/Icons';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { Installment } from '@/types/schemas/loan';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { EntryExitTransition } from 'react-native-reanimated';

const AdvancePayment = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.ADVANCE_PAYMENT>) => {
  const { t } = useTranslation('loan');
  const {
    layout,
    borders,
    gutters,
    common,
    images,
    fonts,
    backgrounds,
    colors,
  } = useTheme();
  const loanId = route.params?.paymentDetails;

  const { isRTL } = useLanguageOrientation();

  const handlePayBtn = () => {
    navigation.navigate(Pages.SELECT_PAYMENT_CARD, {
      enteredPaymentAmount: '0',
    });
  };

  const advancedInstallmentMock: Installment[] = [
    {
      paymentDate: '2024-08-22T15:45:30.000Z',
      paymentAmount: 500,
      status: 'UNPAID',
    },
    {
      paymentDate: '2024-09-22T15:45:30.000Z',
      paymentAmount: 500,
      status: 'UNPAID',
    },
  ];

  return (
    <SafeScreen title={'Pay in advance'} displayBackIcon>
      <View style={layout.flex_1}>
        <View style={[gutters.rowGap_10, gutters.marginBottom_18]}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Upcoming installments (3)
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            color={'gray200'}>
            Loan #{loanId}
          </BaseText>
        </View>
        {advancedInstallmentMock.map((item, index) => (
          <View
            key={`adv-installment-${index}`}
            style={[
              layout.row,
              layout.center,
              layout.justifyBetween,
              gutters.rowGap_10,
              gutters.marginBottom_18,
              backgrounds.light,
              borders.rounded_20,
              gutters.padding_12,
            ]}>
            <View>
              <BaseText variant={TextVariant.M} textAlign={'left'}>
                Due date {formatDateWithLocale(item.paymentDate, isRTL)}
              </BaseText>
              <BaseText variant={TextVariant.S} textAlign={'left'}>
                Amount: AGP {item.paymentAmount}
              </BaseText>
            </View>

            <Animated.View
              layout={EntryExitTransition}
              style={[
                layout.row,
                layout.center,
                gutters.marginHorizontal_10,
                layout.justifyCenter,
                {
                  height: moderateScale(20),
                  width: moderateScale(20),
                  borderRadius: moderateScale(5),
                  borderWidth: moderateScale(2),
                  backgroundColor: colors.primary,
                  borderColor: colors.primary,
                },
              ]}>
              <TickIcon stroke={'white'} />
            </Animated.View>
          </View>
        ))}

        <View style={[gutters.marginVertical_24, common.divider]} />

        <View style={[gutters.rowGap_14, gutters.marginBottom_24]}>
          <View style={[layout.row, layout.justifyBetween]}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              Early payment fees
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              textAlign={'right'}>
              EGP 1,000
            </BaseText>
          </View>
          <View style={[layout.row, layout.justifyBetween]}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              color={'gray200'}>
              {t('loan_details.total_amount')}
            </BaseText>
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              textAlign={'right'}>
              EGP 31,000
            </BaseText>
          </View>
        </View>
        <BaseButton
          style={[borders.rounded_24, gutters.marginHorizontal_20]}
          onPress={handlePayBtn}
          label={t('make_payment.pay_with_card')}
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

export default AdvancePayment;
