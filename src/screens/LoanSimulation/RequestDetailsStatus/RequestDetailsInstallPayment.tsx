import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import React, { useRef } from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import { useTheme } from '@/theme';
import RequestLoanStatus from '../FeedbackScreens/RequestLoanStatus';
import { CalendarIconYellow } from '@/components/atoms/Icons';
import { useSelector } from 'react-redux';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';
import { formatCurrency } from '@/helpers/utils';
import RequestDetailsItem from './components/RequestDetailsItem';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import { useTranslation } from 'react-i18next';
import useTimeout from '@/hooks/useTimeout';
import useRequestDetailsMethods from './hooks/useRequestDetailsMethods';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export default function RequestDetailsInstallPayment({ navigation }: any) {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['process', 'loan']);
  const setTimeout = useTimeout();
  const { isRTL } = useLanguageOrientation();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const currentLoanRequest = useSelector(getLoanRequestSelector);

  const firstName: string =
    currentLoanRequest?.iscoreDetails?.fabCustomer?.firstName ?? '';
  const amountApplied: number =
    currentLoanRequest?.principalApprovedAmount ??
    currentLoanRequest?.principalAccordedAmount ??
    0;

  const onPaymentPlanSuccess = () => {
    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName: t('LOAN_DETAILS.title'),
      });
    }, 1000);
  };
  const onEnhanceSuccess = () => {
    enhanceBottomSheetRef.current?.close();
    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName: t('LOAN_DETAILS.title'),
      });
    }, 1000);
  };
  const { selectPaymentPlan, openEnhance, isPaymentPlanLoading } =
    useRequestDetailsMethods({
      onPaymentPlanSuccess,
      onEnhanceSuccess,
    });

  const presentEnhanceBottomSheet = () => {
    enhanceBottomSheetRef.current?.present();
  };

  return (
    <ScrollView>
      <RequestLoanStatus />
      <View style={[styles.container]}>
        <View style={styles.congratulationContainer}>
          <Text
            style={[
              fonts.size_20,
              fonts.bold,
              {
                lineHeight: moderateScale(28),
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}>
            {t('INSTALL_PAYMENT.CONGRATULATIONS', { firstName })}
          </Text>

          <Text
            style={[fonts.size_16, { textAlign: isRTL ? 'right' : 'left' }]}>
            {t('INSTALL_PAYMENT.PRE_APPROVED_AMOUNT')}
          </Text>

          <View>
            <View
              style={{
                flex: 1,
                flexDirection: isRTL ? 'row-reverse' : 'row',
              }}>
              <Text style={[fonts.size_40, fonts.bold]}>
                {formatCurrency(amountApplied, true)}
              </Text>
              <Text
                style={[
                  fonts.size_20,
                  fonts.bold,
                  { marginLeft: 5, alignSelf: 'flex-end', marginBottom: 5 },
                ]}>
                {t('loan:EGP')}
              </Text>
            </View>

            <ImageVariant
              source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
              resizeMode={'contain'}
              style={[
                {
                  position: 'absolute',
                  right: !isRTL ? moderateScale(-15) : undefined,
                  left: isRTL ? moderateScale(-15) : undefined,
                  top: moderateScale(-20),
                  height: 80,
                  width: 100,
                  transform: [{ scaleX: isRTL ? -1 : 1 }],
                },
              ]}
            />
          </View>
        </View>

        <Text
          style={[
            fonts.size_16,
            {
              lineHeight: moderateScale(24),
              color: '#565656',
              textAlign: isRTL ? 'right' : 'left',
            },
            gutters.marginHorizontal_20,
          ]}>
          {t('INSTALL_PAYMENT.PRE_APPROVED_INFO')}
        </Text>

        <View
          style={[layout.fullWidth, layout.center, gutters.marginVertical_30]}>
          <BaseButton
            labelStyle={{ color: '#C3D72D' }}
            type={'darkPrimary'}
            leftIcon={<CalendarIconYellow />}
            width={moderateScale(350)}
            onPress={selectPaymentPlan}
            label={t('INSTALL_PAYMENT.SELECT_PAYMENT_PLAN')}
            isLoadingWithText={isPaymentPlanLoading}
            disabled={isPaymentPlanLoading}
          />
        </View>

        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />

        <Text
          style={[
            fonts.bold,
            fonts.size_20,
            gutters.marginTop_12,
            gutters.marginHorizontal_16,
            {
              textAlign: isRTL ? 'right' : 'left',
            },
          ]}>
          {t('INSTALL_PAYMENT.WANT_TO_ENHANCE')}
        </Text>
        <View style={[isRTL && layout.rowReverse]}>
          <BaseButton
            type={'primaryLight'}
            width={moderateScale(216)}
            style={[gutters.marginTop_10, gutters.marginHorizontal_16]}
            onPress={presentEnhanceBottomSheet}
            label={t('INSTALL_PAYMENT.ENHANCE_LOAN_AMOUNT')}
          />
        </View>
        <View
          style={[
            layout.fullWidth,
            { height: 4, backgroundColor: '#DEEBED' },
            gutters.marginTop_15,
          ]}
        />
        <View style={[gutters.marginHorizontal_20, gutters.marginVertical_10]}>
          <View style={[styles.headerDetails, isRTL && layout.rowReverse]}>
            <Text style={[styles.headerText, gutters.marginBottom_30]}>
              {t('INSTALL_PAYMENT.REQUEST_DETAILS')}
            </Text>
          </View>
          <RequestDetailsItem />
        </View>

        <View
          style={[
            layout.fullWidth,
            { height: 4, backgroundColor: '#DEEBED' },
            gutters.marginTop_15,
          ]}
        />
        <View style={[gutters.marginHorizontal_15]}>
          <SupportingDocs />
        </View>
        <Spacer height={moderateScale(100)} />
        <EnhanceLoanBottomSheet
          ref={enhanceBottomSheetRef}
          openEnhance={openEnhance}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: moderateScale(15),
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  congratulationContainer: {
    backgroundColor: 'white',
    flexDirection: 'column',
    marginHorizontal: moderateScale(16),
    gap: moderateScale(15),
    padding: moderateScale(15),
    borderRadius: moderateScale(20),
    ...Platform.select({
      ios: {
        shadowColor: '#F8FCFC',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});
