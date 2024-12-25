import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { LoanRequest } from '@/types/schemas/loan';
import { SafeScreen } from '@/components/template';
import { useTheme } from '@/theme';
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { ClockIcon } from '@/components/atoms/Icons';
import { ExpandableView } from '@/components/molecules';
import { useTranslation } from 'react-i18next';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const LoanRequestDetails = ({
  route,
}: UserLoansScreenProps<Pages.LOAN_REQUEST_DETAILS>) => {
  const { layout, borders, colors, gutters, common, backgrounds } = useTheme();
  const { t } = useTranslation(['process', 'common']);
  const { isRTL } = useLanguageOrientation();

  const loan = route.params?.item;
  const [loanDetails, setLoanDetails] = useState<LoanRequest>();

  useEffect(() => {
    const fetchLoanDetails = () => {
      try {
        if (loan) {
          setLoanDetails(loan);
        }
      } catch (error) {
        console.error('Error fetching loan details:', error);
      }
    };
    fetchLoanDetails();
  }, [loan]);

  if (!loanDetails) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeScreen title={'Loan request details'} displayBackIcon>
      <ScrollView showsVerticalScrollIndicator={false} style={[layout.flex_1]}>
        <View style={[gutters.marginHorizontal_14]}>
          <View
            style={[
              layout.row,
              gutters.columnGap_5,
              gutters.padding_5,
              borders.rounded_20,
              layout.justifyBetween,
              gutters.padding_16,
              layout.crop,
              { backgroundColor: colors.warning },
            ]}>
            <ClockIcon
              style={gutters.marginHorizontal_5}
              width={moderateScale(20)}
            />
            <BaseText
              variant={TextVariant.M}
              style={[
                gutters.marginTop_5,
                gutters.rowGap_12,
                { width: moderateScale(275) },
              ]}>
              Your documents to Enhance loan amount are being reviewed.
            </BaseText>
          </View>
          <View
            style={[
              borders.rounded_20,
              backgrounds.light,
              gutters.padding_16,
              gutters.marginTop_20,
              layout.crop,
            ]}>
            <View
              style={[
                layout.shrink,
                gutters.rowGap_5,
                { width: moderateScale(307) },
              ]}>
              <BaseText variant={TextVariant.M}>
                You have been approved for loan amount of{' '}
                <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                  EGP {loanDetails.accordedAmount}
                </BaseText>
                !
              </BaseText>
              <BaseText variant={TextVariant.M}>
                After approving loan enhancement, visit nearest FAB branch with
                the following documents:
              </BaseText>
              <View style={gutters.marginHorizontal_5}>
                <BaseText variant={TextVariant.M}>• Valid National ID</BaseText>
                <BaseText variant={TextVariant.M}>
                  • {t('common:STUDENT_REGISTRATION_DOCUMENT')}
                </BaseText>
              </View>
            </View>
          </View>
          <View style={[layout.justifyStart, gutters.marginVertical_12]}>
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              Loan details
            </BaseText>
          </View>
          <View style={gutters.rowGap_12}>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                {t('process:requestDetails.applicationDate')}
              </BaseText>
              <BaseText variant={TextVariant.M} textAlign={'right'}>
                {formatDateWithLocale(loanDetails.createdDate, isRTL)}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Loan required
              </BaseText>
              <BaseText variant={TextVariant.M} textAlign={'right'}>
                {loanDetails.accordedAmount}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Installment duration
              </BaseText>
              <BaseText variant={TextVariant.M} textAlign={'right'}>
                {loanDetails.amountApplied}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Interest rate
              </BaseText>
              <BaseText variant={TextVariant.M} textAlign={'right'}>
                {loanDetails.interestRate}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Installment amount
              </BaseText>
              <BaseText variant={TextVariant.M} textAlign={'right'}>
                {loanDetails.amountApplied}
              </BaseText>
            </View>
          </View>
          <View style={[gutters.marginVertical_10, common.divider]} />
          <ExpandableView
            key={'request_details'}
            title={t('process:REQUEST_DETAILS_TITLE.title')}
            description={'removePTags'}
            collapsedBoxHeight={moderateScale(70)}
          />
          <View style={[gutters.marginVertical_10, common.divider]} />
          <ExpandableView
            key={'documents'}
            title={t('common:poor_enhancement_needed_screen.modal.title')}
            description={'empty ...'}
            collapsedBoxHeight={moderateScale(70)}
          />
          <View
            style={[
              layout.center,
              gutters.marginVertical_20,
              gutters.marginBottom_80,
            ]}>
            <BaseButton
              onPress={() => {}}
              label={'Find your nearest branch'}
              style={[borders.rounded_18]}
              light
              width={moderateScale(325)}
              height={moderateScale(45)}
            />
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default LoanRequestDetails;
