import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import React from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { CalendarIconYellow, WaitingIcon } from '@/components/atoms/Icons';
import { Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';

import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import RequestDetailsItem from './components/RequestDetailsItem';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { formatCurrency, isRTL } from '@/helpers/utils';
import { useTranslation } from 'react-i18next';

export default function RequestDetailsDocumented({ navigation }: any) {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation('process');
  const dispatch = useDispatch();
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const firstName: string =
    currentLoanRequest?.iscoreDetails?.fabCustomer?.firstName ?? '';
  const amountApplied: number =
    currentLoanRequest?.principalAccordedAmount ?? 0;

  const selectPaymentPlan = () => {
    if (
      task?.form &&
      typeof task.form === 'string' &&
      JSON.parse(task.form as string)?.name ===
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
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
            taskId: task.taskId,
          },
          id: task.taskId,
        }),
      );
    }

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  return (
    <ScrollView>
      <View style={[styles.containerStatus, gutters.marginHorizontal_20]}>
        <WaitingIcon />
        <Text style={styles.text}>
          {t('DOCUMENTED_REQUEST_DETAILS.uploaded_documents_review')}
        </Text>
      </View>
      <View style={styles.container}>
        <View style={styles.congratulationContainer}>
          <Text
            style={[
              fonts.size_20,
              fonts.bold,
              { lineHeight: moderateScale(28) },
            ]}>
            {t('DOCUMENTED_REQUEST_DETAILS.congratulations_message', {
              firstName,
            })}
          </Text>

          <Text style={[fonts.size_16, { color: '#565656' }]}>
            {t('DOCUMENTED_REQUEST_DETAILS.pre_approved_amount_label')}
          </Text>
          <View style={[layout.row]}>
            <Text style={[fonts.size_40, fonts.bold]}>
              {formatCurrency(amountApplied, true)}{' '}
              <Text style={[fonts.size_20, fonts.bold]}>EGP</Text>
            </Text>
            <ImageVariant
              source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
              resizeMode={'contain'}
              style={[
                {
                  position: 'absolute',
                  right: moderateScale(-15),
                  top: moderateScale(-20),
                  height: 80,
                  width: 100,
                  zIndex: -99,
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
              textAlign: 'justify',
            },
            gutters.marginHorizontal_10,
            gutters.marginTop_20,
          ]}>
          {t('DOCUMENTED_REQUEST_DETAILS.loan_enhancement_message')}
        </Text>

        <View
          style={[layout.fullWidth, layout.center, gutters.marginVertical_30]}>
          <BaseButton
            labelStyle={{ color: '#C3D72D' }}
            type={'darkPrimary'}
            disabled
            leftIcon={<CalendarIconYellow />}
            width={moderateScale(350)}
            onPress={selectPaymentPlan}
            label={t('DOCUMENTED_REQUEST_DETAILS.select_payment_plan_label')}
          />
        </View>
      </View>
      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />
      <View style={[gutters.marginHorizontal_20, gutters.marginVertical_10]}>
        <View style={[styles.headerDetails, isRTL && layout.rowReverse]}>
          <Text style={[styles.headerText, gutters.marginBottom_30]}>
            {t('DOCUMENTED_REQUEST_DETAILS.request_details_header')}
          </Text>
        </View>
        <RequestDetailsItem />
      </View>

      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <SupportingDocs />
      <Spacer height={moderateScale(100)} />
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
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCEAD8',
    padding: moderateScale(7),
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: moderateScale(25),
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  documentContainerStyle: {
    marginHorizontal: moderateScale(10),
    gap: moderateScale(10),
    marginBottom: 20,
  },
  documentStyle: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  containerDetails: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    margin: 15,
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    color: '#005F6A',
    fontWeight: 'bold',
    marginRight: 5,
  },
  details: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelDetails: {
    color: '#666',
    fontSize: 16,
  },
  valueDetails: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  containerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF4F4',
    padding: 15,
    borderRadius: 10,
    gap: 7,
    marginVertical: 10,
  },

  text: {
    flex: 1,
    color: '#333',
    fontSize: 14,
  },
});
