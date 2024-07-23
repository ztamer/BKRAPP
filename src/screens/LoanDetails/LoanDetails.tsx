import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Installment, Loan } from '@/types/schemas/loan';
import { ACTIVE_LOAN_REQUEST_MOCK, InstallmentList } from '@/__mocks__/loans';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { InstallmentItem } from '@/components/organism';
import { ClockIcon } from '@/components/atoms/Icons';
import moment from 'moment-timezone';
import Stepper, { StepsProp } from '@/components/molecules/Stepper';
import { CURRENCY } from '@/enums/Currencies';
import ToggleSwitch from 'toggle-switch-react-native';

const LoanDetails = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.LOAN_DETAILS>) => {
  const { layout, fonts, borders, colors, gutters, common, backgrounds } =
    useTheme();
  const loanId: string = route.params?.itemId;
  const [loanDetails, setLoanDetails] = useState<Loan>();
  const [paidInstallments, setPaidInstallments] = useState<
    Installment[] | null
  >();
  const [unpaidInstallments, setUnpaidInstallments] = useState<
    Installment[] | null
  >();
  const [openPayment, setOpenPayment] = useState<boolean>(false);
  const loansSteps: StepsProp = [
    { status: 'current' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
    { status: 'future' },
  ];
  useEffect(() => {
    if (InstallmentList) {
      const unpaid = InstallmentList.filter(value => value.status === 'UNPAID');
      const paid = InstallmentList.filter(value => value.status === 'PAID');
      setUnpaidInstallments(unpaid);
      setPaidInstallments(paid);
    }
  }, [InstallmentList]);
  useEffect(() => {
    const fetchLoanDetails = () => {
      try {
        // Simulate fetching loan details from an API
        const data = ACTIVE_LOAN_REQUEST_MOCK;
        setLoanDetails(data);
      } catch (error) {
        console.error('Error fetching loan details:', error);
      }
    };
    fetchLoanDetails();
  }, [loanId]);

  if (!loanDetails) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  const handlePayBtn = () => {
    console.log('PAY');
    navigation.navigate(Pages.MAKE_PAYMENT, {
      paymentDetails: 30000,
    });
  };

  return (
    <SafeScreen
      title={`Loan #${loanId}`}
      style={backgrounds.primaryLimeLight}
      displayBackIcon>
      <ScrollView style={layout.flex_1} showsVerticalScrollIndicator={false}>
        <View
          style={[
            backgrounds.light,
            borders.roundedTopEnd_20,
            borders.roundedTopStart_20,
            gutters.marginTop_80,
          ]}>
          <View
            style={[
              borders.rounded_20,
              backgrounds.light,
              styles.boxShadow,
              gutters.marginHorizontal_18,
              {
                height: moderateScale(430),
                width: moderateScale(300),
              },
              layout.justifyBetween,
              gutters.padding_10,
              gutters.negative_marginTop_80,
              layout.crop,
            ]}>
            <View style={[layout.shrink, gutters.rowGap_5]}>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_5,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                  EGP{loanDetails.approvedAmount}
                </BaseText>
                <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                  EGP{loanDetails.approvedAmount}
                </BaseText>
              </View>
              <View
                style={[
                  layout.row,
                  gutters.marginBottom_10,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M} color={'gray200'}>
                  Loan amount
                </BaseText>
                <BaseText variant={TextVariant.M} color={'gray200'}>
                  Remaining
                </BaseText>
              </View>
              <View style={gutters.marginBottom_40}>
                <Stepper steps={loansSteps} width={43} />
                <Text
                  style={[
                    gutters.paddingTop_5,
                    { textAlign: 'left', color: '#565656' },
                  ]}>
                  <Text style={{ fontWeight: 'bold', color: '#2C2C2C' }}>
                    1 of 6
                  </Text>{' '}
                  installments paid (16,800 EGP/mo.)
                </Text>
              </View>
              <View style={[layout.row, layout.justifyBetween]}>
                <View>
                  <BaseText variant={TextVariant.M} textAlign={'left'}>
                    Due amount (20 Nov)
                  </BaseText>
                  <Text
                    style={[
                      fonts.dark,
                      fonts.size_24,
                      fonts.bold,
                      fonts.textLeft,
                    ]}>
                    {`16,800 ${CURRENCY.EGP}`}
                  </Text>
                </View>
                <ImageVariant
                  source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                  resizeMode={'contain'}
                  style={[{ width: moderateScale(100) }]}
                />
              </View>
            </View>
            <View style={[layout.colVCenter]}>
              <View
                style={[
                  layout.row,
                  layout.justifyStart,
                  gutters.columnGap_5,
                  gutters.padding_5,
                  borders.rounded_12,
                  {
                    backgroundColor: colors.warning,
                    width: moderateScale(280),
                  },
                ]}>
                <ClockIcon
                  style={gutters.marginHorizontal_5}
                  width={moderateScale(20)}
                />
                <BaseText variant={TextVariant.M} style={gutters.marginTop_5}>
                  Your installment is due{' '}
                  <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                    {moment(loanDetails.bookingDate).format('DD MMM YYYY')}
                  </BaseText>
                </BaseText>
              </View>
              <BaseButton
                onPress={handlePayBtn}
                width={moderateScale(270)}
                label={'Make a payment'}
                type={'darkPrimary'}
                labelStyle={[{ color: '#C3D72D' }]}
                withShadow
              />
              <View
                style={[
                  layout.row,
                  layout.fullWidth,
                  gutters.paddingVertical_16,
                  layout.justifyBetween,
                ]}>
                <BaseText variant={TextVariant.M}>
                  Set up automatic payments
                </BaseText>
                <ToggleSwitch
                  isOn={openPayment}
                  onColor={'#f4f3f4'}
                  offColor={'#DEEBED'}
                  circleColor={openPayment ? '#f4f3f4' : '#006A73'}
                  onToggle={isOn => {
                    setOpenPayment(isOn);
                  }}
                />
              </View>
            </View>
          </View>
          <View
            style={[
              layout.row,
              gutters.columnGap_5,
              layout.justifyBetween,
              gutters.marginHorizontal_12,
              gutters.paddingTop_20,
            ]}>
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              All installment ({InstallmentList.length})
            </BaseText>
          </View>
          <View style={gutters.marginBottom_80}>
            <View
              style={[
                layout.row,
                gutters.columnGap_12,
                gutters.paddingHorizontal_10,
                layout.itemsCenter,
                gutters.marginTop_18,
              ]}>
              <BaseText variant={TextVariant.M} textAlign={'left'}>
                Upcoming ({unpaidInstallments?.length})
              </BaseText>
              <View style={[common.divider, { width: moderateScale(220) }]} />
            </View>
            {unpaidInstallments &&
              unpaidInstallments.map((item, index) => (
                <InstallmentItem
                  key={`unpaid-installment-${index}`}
                  item={item}
                  index={index}
                />
              ))}
            <View style={[gutters.paddingVertical_10]} />
            <View
              style={[
                layout.row,
                gutters.columnGap_12,
                gutters.paddingHorizontal_10,
                layout.itemsCenter,
              ]}>
              <BaseText variant={TextVariant.M} textAlign={'left'}>
                Paied ({paidInstallments?.length})
              </BaseText>
              <View style={[common.divider, { width: moderateScale(250) }]} />
            </View>

            {paidInstallments &&
              paidInstallments.map((item, index) => (
                <InstallmentItem
                  key={`paid-installment-${index}`}
                  item={item}
                  index={index}
                />
              ))}
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};
const styles = StyleSheet.create({
  boxShadow: {
    margin: 10,
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
});

export default LoanDetails;
