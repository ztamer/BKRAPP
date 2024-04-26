import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Installment, Loan } from '@/types/schemas/loan';
import { ACTIVE_LOAN_REQUEST_MOCK, InstallmentList } from '@/__mocks__/loans';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { InstallmentItem, Slider } from '@/components/organism';
import { LIST_ITEM_HEIGHT } from '@/components/organism/ListItem';
import { ClockIcon } from '@/components/atoms/Icons';
import moment from 'moment-timezone';

const LoanDetails = ({
  route,
  navigation,
}: UserLoansScreenProps<Pages.LOAN_DETAILS>) => {
  const { layout, fonts, borders, colors, gutters, common, backgrounds } =
    useTheme();
  const loanId = route.params?.itemId;
  const [loanDetails, setLoanDetails] = useState<Loan>();
  const [paidInstallments, setPaidInstallments] = useState<
    Installment[] | null
  >();
  const [unpaidInstallments, setUnpaidInstallments] = useState<
    Installment[] | null
  >();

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
  const PayInAdvance = () => {
    console.log('PAY in advance');
    navigation.navigate(Pages.ADVANCE_PAYMENT, {
      paymentDetails: 30000,
    });
  };
  return (
    <SafeScreen title={'Installments'} displayBackIcon>
      <ScrollView style={layout.flex_1}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          Loan #{loanId}
        </BaseText>
        <View
          style={[
            borders.rounded_8,
            backgrounds.light,
            { height: LIST_ITEM_HEIGHT },
            layout.justifyBetween,
            gutters.padding_10,
            gutters.marginTop_16,
            layout.crop,
          ]}>
          <View style={[layout.shrink, gutters.rowGap_5]}>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                EGP{loanDetails.approvedAmount}
              </BaseText>
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                EGP{loanDetails.approvedAmount}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Loan amount
              </BaseText>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Remaining
              </BaseText>
            </View>
            <View style={gutters.marginVertical_16}>
              <Slider
                initialValue={1}
                max={6}
                min={1}
                displayTracker={false}
                width={moderateScale(330)}
                onChange={newVal => console.log(newVal.value)}
              />
            </View>
            <View style={gutters.rowGap_5}>
              <BaseText variant={TextVariant.M} textAlign={'center'}>
                0 of 6 installments paid
              </BaseText>

              <BaseText variant={TextVariant.M} textAlign={'center'}>
                Monthly installment amount EGP 15,000
              </BaseText>
            </View>
          </View>
        </View>
        <View
          style={[gutters.rowGap_12, gutters.marginTop_16, layout.colVCenter]}>
          <View
            style={[
              layout.row,
              layout.justifyStart,
              gutters.columnGap_10,
              gutters.padding_5,
              borders.rounded_20,
              { backgroundColor: colors.warning, width: moderateScale(320) },
            ]}>
            <ClockIcon
              style={gutters.marginHorizontal_5}
              width={moderateScale(20)}
            />
            <BaseText variant={TextVariant.M} style={gutters.marginTop_5}>
              Upcoming installment due{' '}
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {moment(loanDetails.bookingDate).format('DD MMM YYYY')}
              </BaseText>
            </BaseText>
          </View>
          <BaseButton
            style={[borders.rounded_24, gutters.marginHorizontal_20]}
            onPress={handlePayBtn}
            label={'Make a payment'}
            width={moderateScale(320)}
            height={moderateScale(55)}
          />
          <View
            style={[
              layout.row,
              layout.justifyStart,
              gutters.padding_5,
              gutters.paddingVertical_16,
              borders.rounded_20,
              backgrounds.light,
              { width: moderateScale(320) },
            ]}>
            <BaseText
              variant={TextVariant.M}
              style={gutters.marginHorizontal_12}>
              Set up automatic payment
            </BaseText>
          </View>
        </View>
        <View
          style={[
            layout.row,
            gutters.columnGap_5,
            layout.justifyBetween,
            gutters.marginVertical_12,
          ]}>
          <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
            All installment ({InstallmentList.length})
          </BaseText>
          <TouchableOpacity onPress={PayInAdvance}>
            <BaseText
              variant={TextVariant.M}
              textAlign={'right'}
              style={fonts.textUnderLine}>
              Pay in advance
            </BaseText>
          </TouchableOpacity>
        </View>
        <View style={gutters.marginBottom_80}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Upcoming
          </BaseText>
          {unpaidInstallments &&
            unpaidInstallments.map((item, index) => (
              <InstallmentItem
                key={`unpaid-installment-${index}`}
                item={item}
                index={index}
              />
            ))}
          <View style={[gutters.paddingVertical_10, common.divider]} />
          <BaseText
            variant={TextVariant.M}
            textAlign={'left'}
            style={gutters.paddingTop_10}>
            Done
          </BaseText>
          {paidInstallments &&
            paidInstallments.map((item, index) => (
              <InstallmentItem
                key={`paid-installment-${index}`}
                item={item}
                index={index}
              />
            ))}
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default LoanDetails;
