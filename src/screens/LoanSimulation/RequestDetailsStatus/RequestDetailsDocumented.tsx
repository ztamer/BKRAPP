import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Animated,
  SectionList,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import {
  CalendarIconYellow,
  DropDownArrowIconRequestDetails,
  PropertyIcon,
} from '@/components/atoms/Icons';

import { Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';
import RequestLoanStatus, {
  RequestLoanStatusEnum,
} from '../FeedbackScreens/RequestLoanStatus';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Workflows } from '@/enums/Workflows';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import SupportingDocs from '../SupportingDocs/SupportingDocs';

const DOCUMENTS = [
  {
    title: 'Property Details',
    data: ['Property Deed', 'Purchase Agreement', 'Survey Report'],
  },
  {
    title: 'License Cards',
    data: ['Driver’s License', 'Business License', 'Health Permit'],
  },
];

export default function RequestDetailsDocumented({ navigation }: any) {
  const { fonts, layout, gutters } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );

  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const formulasMapper = calculatorConfigSelecor?.formulas?.reduce?.(
    (map: any, formula: any) => {
      return {
        ...map,
        [formula.name]: formula.value,
      };
    },
    {},
  );

  const factorMapper: { [key: string]: string } =
    calculatorConfigSelecor?.factors?.reduce?.((map: any, factor) => {
      if (factor.type === FactorType.UniqueValueFactor) {
        return {
          ...map,
          [factor.name]: factor?.value,
        };
      }
      return map;
    }, {});

  const factorIntervalMapper = calculatorConfigSelecor?.factors?.reduce?.(
    (map: any, factor: any) => {
      return {
        ...map,
        [factor.name]: factor,
      };
    },
    {},
  );

  const payload = {
    os_version: Platform.Version,
    os_type: Platform.OS,
    form_school_name: levelDetails?.merchantName,
    form_school_year: levelDetails?.academicYear?.nameEn,
    academic_year_id: levelDetails?.tuitionFees?.id,
    merchant_branch_id: levelDetails?.id,
    form_marital_status: task?.data?.form_marital_status || '',
    form_email: task?.data?.form_email || '',
    form_age: task?.data?.form_age?.toString() || '',
    form_employment_type: task?.data?.form_employment_type || 'S',
    form_first_name: task?.data?.form_first_name || '',
    approved_amount: task?.data?.approved_amount,
    plan: task?.data?.plan || false,
    form_street: task?.data?.form_street || '',
    form_governorate: task?.data?.form_governorate || '',
    form_police_station: task?.data?.form_police_station || '',
    school_fees: Number(task?.data?.principal_approved_amount),
    requested_amount: task?.data?.requested_amount,
    processInstanceId: task?.processInstanceId || '',
    selectPayload: {
      processInstanceId: task?.processInstanceId || '',
      requestAmount: Number(task?.data?.school_fees),
    },
    admin_fees: factorMapper?.FEES_PERCENTAGE,
    requested_min_value: factorIntervalMapper?.LA.startValue,
    interest_rate: factorMapper?.TI,
    formula: formulasMapper && formulasMapper['Education Simulator'],
    principal_approved_amount: task?.data?.principal_approved_amount,
  };

  useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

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

  return (
    <ScrollView>
      <RequestLoanStatus status={RequestLoanStatusEnum.INFO} />
      <View style={styles.container}>
        <View style={styles.congratulationContainer}>
          <Text
            style={[
              fonts.size_20,
              fonts.bold,
              { lineHeight: moderateScale(28) },
            ]}>
            Congratulations, Ali! Your loan request is pre-approved.
          </Text>

          <Text style={[fonts.size_16, { color: '#565656' }]}>
            Pre-approved loan amount
          </Text>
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
            gutters.marginTop_20,
          ]}>
          Loan enhancement request is currently being reviewed. Once you receive
          feedback regarding your request, you will be able to select a plan.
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
            label={'Select Payment Plan'}
          />
        </View>

        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />
        <View style={styles.boxContainer}>
          <View style={styles.card}>
            <Text style={[styles.header, gutters.marginBottom_20]}>
              Request details
            </Text>

            <View>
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
        </View>
      </View>

      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <View
        style={[
          styles.headerDetails,
          gutters.marginHorizontal_15,
          gutters.marginTop_40,
        ]}>
        <Text style={styles.header}>Supporting documents</Text>
        <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <DropDownArrowIconRequestDetails />
          </Animated.View>
        </TouchableOpacity>
      </View>
      {isExpanded && (
        <View style={[gutters.marginHorizontal_15]}>
          <SectionList
            sections={DOCUMENTS}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <View style={[styles.headerDetails]}>
                <Text style={[fonts.size_16, { color: '#565656' }]}>
                  {item}
                </Text>
                <PropertyIcon />
              </View>
            )}
            renderSectionHeader={({ section: { title } }) => (
              <View style={[gutters.marginVertical_20]}>
                <Text style={[fonts.bold, fonts.size_16]}>{title}</Text>
              </View>
            )}
          />
        </View>
      )}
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
});
