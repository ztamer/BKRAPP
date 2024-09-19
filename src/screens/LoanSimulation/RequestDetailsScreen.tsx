import { BaseButton, ImageVariant } from '@/components/atoms';
import { CalendarIconYellow } from '@/components/atoms/Icons';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Workflows } from '@/enums/Workflows';
import { moderateScale } from '@/helpers/dim';
import useOnboardingDataMapper from '@/hooks/useOnboardingDataMapper';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useRef } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import RequestLoanStatus from './FeedbackScreens/RequestLoanStatus';

const RequestDetailsScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const { fonts, layout, gutters } = useTheme();
  const loan = {
    adminFeesAmount: 1500, // Example amount in EGP
    interestRate: 7.5, // Example interest rate in percentage
    tenorApplied: 24, // Example tenor in months
    installmentAmount: 5000, // Example installment amount in EGP
  };
  const dispatch = useDispatch();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const { loanRequestMapper: payload } = useOnboardingDataMapper();

  const selectPaymentPlan = () => {
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'true',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task.taskId,
        },
        id: task.taskId,
      }),
    );

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  const presentEnhanceBottomSheet = () => {
    enhanceBottomSheetRef.current?.present();
  };

  const openEnhance = () => {
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'false',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task.taskId,
        },
        id: task.taskId,
      }),
    );
    enhanceBottomSheetRef.current?.close();

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  if (!loan) {
    return null;
  }

  return (
    <SafeScreen title={'Loan details'} displayBackIcon>
      <ScrollView>
        <RequestLoanStatus />
        <View style={styles.container}>
          <View style={styles.congratulationContainer}>
            <Text
              style={[
                fonts.size_20,
                fonts.bold,
                { lineHeight: moderateScale(28) },
              ]}>
              Congratulations, Ali! Your loan request is pre-approved
            </Text>

            <Text style={[fonts.size_16]}>Pre approved loan amount</Text>
            <View style={[layout.row]}>
              <Text style={[fonts.size_40, fonts.bold]}>
                92,564 <Text style={[fonts.size_20, fonts.bold]}>EGP</Text>
              </Text>
              <ImageVariant
                source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                resizeMode={'contain'}
                style={[
                  {
                    width: moderateScale(100),
                    right: moderateScale(-25),
                  },
                ]}
              />
            </View>
          </View>

          <Text
            style={[
              fonts.size_16,
              { lineHeight: moderateScale(24), color: '#565656' },
              gutters.marginHorizontal_10,
            ]}>
            We are pleased to inform you that you have been pre-approved for a
            loan. Take the next step by selecting a suitable plan!
          </Text>

          <View
            style={[
              layout.fullWidth,
              layout.center,
              gutters.marginVertical_30,
            ]}>
            <BaseButton
              labelStyle={{ color: '#C3D72D' }}
              type={'darkPrimary'}
              leftIcon={<CalendarIconYellow />}
              width={moderateScale(350)}
              onPress={selectPaymentPlan}
              label={'Select Payment Plan'}
            />
          </View>

          <View
            style={[
              layout.fullWidth,
              { height: 4, backgroundColor: '#DEEBED' },
            ]}
          />

          <Text style={[fonts.bold, fonts.size_20, gutters.marginTop_12]}>
            Want to enhance loan amount?
          </Text>

          <BaseButton
            type={'primaryLight'}
            width={moderateScale(216)}
            style={[gutters.marginTop_10]}
            onPress={presentEnhanceBottomSheet}
            label={'Enhance Loan Amount'}
          />

          <View
            style={[
              layout.fullWidth,
              { height: 4, backgroundColor: '#DEEBED' },
              gutters.marginTop_15,
            ]}
          />

          <View style={styles.boxContainer}>
            <View style={styles.card}>
              <Text style={styles.header}>Request details</Text>
              <View style={styles.detailRow}>
                <Text style={styles.label}>School name</Text>
                <Text style={styles.value}>AIS</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Student name</Text>
                <Text style={styles.value}>Youssef Ali</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Current student grade</Text>
                <Text style={styles.value}>Grade 6</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>Application date</Text>
                <Text style={styles.value}>3 Feb 2024</Text>
              </View>
            </View>
          </View>

          <BaseButton
            label={'Enhance loan amount'}
            onPress={presentEnhanceBottomSheet}
          />

          <EnhanceLoanBottomSheet
            ref={enhanceBottomSheetRef}
            openEnhance={openEnhance}
          />
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(10),
    flexDirection: 'column',
    gap: moderateScale(15),
  },
  congratulationContainer: {
    backgroundColor: 'white',
    flexDirection: 'column',
    marginHorizontal: moderateScale(10),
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
  boxContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    padding: moderateScale(10),
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default RequestDetailsScreen;
