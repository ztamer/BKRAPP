import { InstallmentList } from '@/__mocks__/loans';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { ClockIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import Stepper, { StepsProp } from '@/components/molecules/Stepper';
import { InstallmentItem } from '@/components/organism';
import Accordion, { AccordionRef } from '@/components/organism/Accordion';
import { SafeScreen } from '@/components/template';
import { CURRENCY } from '@/enums/Currencies';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { UserLoansScreenProps } from '@/types/navigation';
import { Installment } from '@/types/schemas/loan';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ToggleSwitch from 'toggle-switch-react-native';
import DetailsSection from './DetailsSection';

const LoanDetailInfo = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  const { layout } = useTheme();
  return (
    <View style={[layout.rowHCenter, layout.justifyBetween, layout.fullWidth]}>
      <BaseText variant={TextVariant.M}>{title}</BaseText>
      <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
        {content}
      </BaseText>
    </View>
  );
};

const LoanDetails = ({
  navigation,
}: UserLoansScreenProps<Pages.LOAN_DETAILS>) => {
  const { layout, fonts, borders, colors, gutters, common, backgrounds } =
    useTheme();
  const loanDetailsAccordionRef = useRef<AccordionRef>(null);
  const { t } = useTranslation(['loan']);
  const [isLoanDetailsAccordionOpen, setLoanDetailsAccordionOpen] =
    useState(false);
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

  const handlePayBtn = () => {
    navigation.navigate(Pages.MAKE_PAYMENT, {
      paymentDetails: 30000,
    });
  };

  const handleToggleAccordion = () => {
    if (loanDetailsAccordionRef.current) {
      loanDetailsAccordionRef.current.toggleAccordion(); // This calls the toggleAccordion method inside the Accordion
      setLoanDetailsAccordionOpen(_prev => !_prev);
    }
  };

  return (
    <SafeScreen
      title={`Loan #`}
      style={backgrounds.primaryLimeLight}
      displayBackIcon>
      <ScrollView style={layout.flex_1} showsVerticalScrollIndicator={false}>
        <View
          style={[
            backgrounds.light,
            borders.roundedTopEnd_20,
            borders.roundedTopStart_20,
            gutters.marginTop_80,
            gutters.rowGap_10,
          ]}>
          <View
            style={[
              borders.rounded_20,
              backgrounds.light,
              styles.boxShadow,
              layout.selfCenter,
              {
                width: moderateScale(300),
              },
              layout.justifyBetween,
              gutters.padding_10,
              gutters.negative_marginTop_80,
              layout.crop,
            ]}>
            <View style={[layout.shrink, gutters.rowGap_10]}>
              <View style={[gutters.rowGap_10]}>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    layout.justifyBetween,
                  ]}>
                  <View>
                    <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                      EGP 123123
                    </BaseText>
                    <BaseText variant={TextVariant.M} color={'gray200'}>
                      {t('loan_details.total_amount')}
                    </BaseText>
                  </View>

                  <View>
                    <BaseText
                      variant={TextVariant.M}
                      weight={TextWeight.Bold}
                      style={[fonts.textRight]}>
                      EGP 312312
                    </BaseText>
                    <BaseText variant={TextVariant.M} color={'gray200'}>
                      {t('loan_details.total_remaining')}
                    </BaseText>
                  </View>
                </View>
                <View>
                  <Stepper steps={loansSteps} width={43} />
                  <Text
                    style={[
                      gutters.paddingTop_5,
                      { textAlign: 'left', color: '#565656' },
                    ]}>
                    <Text style={{ fontWeight: 'bold', color: '#2C2C2C' }}>
                      1 of 6
                    </Text>{' '}
                    {t('loan_details.installments_paid')} (16,800 EGP/mo.)
                  </Text>
                </View>
              </View>
              <View style={[layout.row, layout.justifyBetween]}>
                <View>
                  <BaseText variant={TextVariant.M} textAlign={'left'}>
                    {t('loan_details.due_amount')} (20 Nov)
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
            <View style={[layout.colVCenter, gutters.rowGap_10]}>
              <View
                style={[
                  layout.rowHCenter,
                  layout.justifyStart,
                  gutters.padding_5,
                  borders.rounded_12,
                  {
                    backgroundColor: colors.darkOrange,
                    width: moderateScale(280),
                  },
                ]}>
                <ClockIcon
                  style={gutters.marginHorizontal_5}
                  width={moderateScale(20)}
                />
                <View style={[layout.rowHCenter]}>
                  <BaseText variant={TextVariant.M} style={[]}>
                    {t('loan_details.installment_due')}{' '}
                  </BaseText>
                  <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                    {t('due')?.toLowerCase()} in 8d.
                  </BaseText>
                </View>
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
                  {t('setup_automatic_payment')}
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
          <View>
            <View
              style={[
                layout.row,
                gutters.columnGap_5,
                layout.justifyBetween,
                gutters.marginHorizontal_12,
                gutters.paddingTop_20,
              ]}>
              <BaseText variant={TextVariant.H3} weight={TextWeight.Bold}>
                {t('loan_installments')}
              </BaseText>
            </View>
            <View>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_12,
                  gutters.paddingHorizontal_10,
                  layout.itemsCenter,
                  gutters.marginTop_18,
                ]}>
                <BaseText variant={TextVariant.M} textAlign={'left'}>
                  {t('upcoming')} ({unpaidInstallments?.length})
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
                  {t('paid')} ({paidInstallments?.length})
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
          <View style={[gutters.paddingHorizontal_10, gutters.rowGap_10]}>
            <TouchableOpacity onPress={handleToggleAccordion}>
              <DetailsSection
                title={t('loan_details.title')}
                isAccordionOpen={isLoanDetailsAccordionOpen}
              />
            </TouchableOpacity>
            <Accordion ref={loanDetailsAccordionRef} style={[gutters.rowGap_5]}>
              <LoanDetailInfo
                title={t('loan_details.requested_loan_amount')}
                content={'100,000 EGP'}
              />
              <LoanDetailInfo
                title={t('loan_details.admin_fee')}
                content={'2,562 EGP'}
              />
              <LoanDetailInfo
                title={t('loan_details.total_loan_amount')}
                content={'102,510 EGP'}
              />
              <LoanDetailInfo
                title={t('loan_details.interest_rate')}
                content={'8%'}
              />
              <LoanDetailInfo
                title={t('loan_details.loan_duration')}
                content={'6 months'}
              />
              <LoanDetailInfo
                title={t('loan_details.monthly_installment')}
                content={'16,800 EGP'}
              />
            </Accordion>
          </View>
          <Spacer height={moderateScale(80)} />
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
