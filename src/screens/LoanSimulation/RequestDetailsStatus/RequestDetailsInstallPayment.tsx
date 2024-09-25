import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import React, { useRef } from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import { useTheme } from '@/theme';
import RequestLoanStatus from '../FeedbackScreens/RequestLoanStatus';
import { CalendarIconYellow } from '@/components/atoms/Icons';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useDispatch, useSelector } from 'react-redux';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Pages } from '@/enums/Pages';

export default function RequestDetailsInstallPayment({ navigation }: any) {
  const { fonts, layout, gutters } = useTheme();
  const dispatch = useDispatch();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const selectPaymentPlan = () => {
    if (
      task?.form &&
      typeof task.form === 'string' &&
      JSON.parse(task.form as string)?.name ===
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            request: {
              additionalData: {
                plan: 'true',
              },
            },
            queryParams: {
              processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
              taskId: task?.taskId,
            },
            id: task?.taskId,
          }),
        );
      }, 300);
    }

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

  return (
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
          style={[layout.fullWidth, layout.center, gutters.marginVertical_30]}>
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
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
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
  );
}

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
