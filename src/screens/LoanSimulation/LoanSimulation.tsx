/* eslint-disable @typescript-eslint/restrict-template-expressions */
import { useEffect, useRef, useState } from 'react';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Modals, Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { updateOnboardingProcessStepAction } from '@/store/localStore/userIdentityStore/action';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import {
  AlertModule,
  LookupModule,
  UserIdentityModule,
} from '@/store/localStore';
import { CommonActions } from '@react-navigation/native';
import {
  Dimensions,
  Platform,
  StatusBar,
  View,
  StyleSheet,
  Text,
} from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';
import EditMartialStatus from './EditMartialStatus';
import EditAddress from './EditAddress';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { ScrollView } from 'react-native-gesture-handler';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { parseInt } from 'lodash';
import { FactorType } from '@/store/localStore/loanStore/types';
import TermsAndConditions from './TermsAndConditions';
import { useTranslation } from 'react-i18next';

const LoanSimulationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { layout, common, gutters, fonts } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  const dispatch = useDispatch();
  const { backgrounds, colors } = useTheme();
  const { t } = useTranslation();
  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );

  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );

  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [addressData, setAddressData] = useState(null);

  useEffect(() => {
    if (task && task.form) {
      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    } else if (task && task.status) {
      if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS) {
        navigation.replace(Pages.USER_INFORMATION_SCREEN);
        return;
      }
      if (task.status !== 'OPENED') {
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Process,
            message: task.status ?? '',
          }),
        );
      }
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        }),
      ); // TODO should navigate on alert hide action
    }
  }, [task]);

  useEffect(() => {
    dispatch(
      LookupModule.actions.getGovernorateAction({
        category: 'governorate_list',
        name: 'governorates',
        depth: 1,
      }),
    );
    dispatch(getCalculatorConfigAction({ name: 'EDUCATION_LOAN' }));
  }, []);

  useEffect(() => {
    if (
      currentOnboardingStep &&
      currentOnboardingStep !== OnboardingForms.REGISTRATION_FORM &&
      currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM
    ) {
      if (
        currentOnboardingStep === OnboardingForms.VALIFY_FORM ||
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS
      ) {
        navigation.replace(Pages.SCANNER_SCREEN);
      }
    }
  }, [currentOnboardingStep]);

  useEffect(() => {
    if (
      currentOnboardingStep === OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    }
    return () =>
      navigation.getParent()?.setOptions({
        tabBarStyle: undefined,
      });
  }, [navigation, currentOnboardingStep]);

  // const startOnboardingProcess = () => {
  //   dispatch(
  //     BusinessProcessModule.actions.startProcessAction({
  //       processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
  //     }),
  //   );
  // };

  const updateAddressData = (values: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setAddressData(values);
    editAddressRef?.current?.close();
  };
  const loanRequestMapper = () => {
    return {
      os_version: Platform.Version,
      os_type: Platform.OS,
      form_school_name: levelDetails?.merchantName,
      form_school_year: levelDetails?.academicYear?.nameEn,
      academic_year_id: levelDetails.tuitionFees.id,
      merchant_branch_id: levelDetails.id,
      form_marital_status: task?.data?.form_marital_status || '',
      form_updated_marital_status: maritalStatus,
      form_email: task?.data?.form_email || '',
      form_age: task?.data?.form_age?.toString() || '',
      form_updated_police_station:
        task?.data?.form_updated_police_station?.toString() || '',
      form_employment_type: task?.data?.form_employment_type || 'S',
      form_first_name: task?.data?.form_first_name || '',
      approved_amount: task?.data?.approved_amount || '',
      plan: task?.data?.plan || false,
      ...(addressData || {}),
      school_fees: task?.data?.requested_amount || '',
      selectPayload: {
        processInstanceId: task?.processInstanceId || '',
        requestAmount: Number(task?.data?.requested_amount),
      },
      admin_fees: factorMapper?.FEES_PERCENTAGE,
      interest_rate: factorMapper?.TI,
      formula: formulasMapper && formulasMapper['Education Simulator'],
    };
  };

  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const factorMapper = calculatorConfigSelecor?.factors?.reduce?.(
    (map: any, factor) => {
      if (factor.type === FactorType.UniqueValueFactor) {
        return {
          ...map,
          [factor.name]: factor?.value,
        };
      }
      return map;
    },
    {},
  );

  const formulasMapper = calculatorConfigSelecor?.formulas?.reduce?.(
    (map: any, formula: any) => {
      return {
        ...map,
        [formula.name]: formula.value,
      };
    },
    {},
  );

  const data = [
    {
      label: 'Interest rate',
      value: factorMapper?.Ir ?? '',
      subtext:
        'Depends on the customer profile. Calculated using a reducing balance methodology where interest is applied on the outstanding principal on a monthly basis.',
    },
    {
      label: 'Admin fee',
      value: `${(factorMapper?.FEES_PERCENTAGE ?? 0) * 100}% of loan amount`,
    },
    {
      label: 'Late payment fee',
      value: `EGP ${factorMapper?.LPF ?? '0'} / late installment`,
    },
    {
      label: 'Early settlement fee',
      value: factorMapper?.ESF
        ? // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          `${parseInt(factorMapper?.ESF)}% of outstanding principal `
        : 0,
    },
    { label: 'Clearance letter', value: `EGP ${factorMapper?.CL ?? 0}` },
    { label: 'Liability letter', value: `EGP  ${factorMapper?.LL ?? 0}` },
  ];

  const loanRequestAdditionalData = loanRequestMapper();

  useEffect(() => {
    if (maritalStatus === task?.data?.form_marital_status) {
      delete loanRequestAdditionalData['form_updated_marital_status'];
    }
  }, [maritalStatus]);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);

  const children = task ? (
    <View
      style={
        currentOnboardingStep === OnboardingForms.CONGRATULATION_SCREEN_MOBILE
          ? styles.congratulationScreenStyle
          : undefined
      }>
      <TaskScreen
        taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
        task={task}
        isLoading={isTaskLoading}
        ocrUser={loanRequestAdditionalData}
        onCustomEvent={(type: string, receivedData: any) => {
          if (type === 'editMaritalStatus') {
            editMartialStatusRef?.current?.present();
          } else if (type === 'editAddress') {
            editAddressRef?.current?.present();
          } else if (type === 'triggerInterestRateEvent') {
            triggerInterestRate?.current?.present();
            // eslint-disable-next-line no-restricted-syntax
            console.log('🚀 ~ receivedData:', receivedData);
          }
        }}
        bgColor={
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
            ? colors.surfaceLime
            : undefined
        }
        submissionData={{
          ...(addressData || {}),
          ...loanRequestAdditionalData,
        }}
      />
      <BottomSheetContainer
        name={Modals.EDIT_MARTIAL_STATUS}
        ref={editMartialStatusRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          editMartialStatusRef &&
          editMartialStatusRef.current &&
          editMartialStatusRef.current.close()
        }
        snapPoints={['50%', '50%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              editMartialStatusRef.current?.close();
            }}
            actionText={'Edit marital status'}>
            <EditMartialStatus
              defaultValue={maritalStatus ?? task?.data?.form_marital_status}
              onChange={newMaritalStatus => {
                setMaritalStatus(newMaritalStatus);
                editMartialStatusRef.current?.close();
              }}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      <BottomSheetContainer
        name={Modals.TERMS_AND_CONDITIONS}
        ref={termsAndConditionsRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          termsAndConditionsRef &&
          termsAndConditionsRef.current &&
          termsAndConditionsRef.current.close()
        }
        snapPoints={['100%', '100%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              termsAndConditionsRef.current?.close();
            }}
            actionText={t('Terms & conditions')}>
            <TermsAndConditions termsAndConditions={termsAndConditions} />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      <BottomSheetContainer
        name={Modals.TRIGGER_INTEREST_RATE}
        ref={triggerInterestRate}
        handleComponent={() => null}
        enableDismissOnClose={false}
        onDismiss={() =>
          triggerInterestRate &&
          triggerInterestRate.current &&
          triggerInterestRate.current.close()
        }
        snapPoints={['80%']}>
        <BottomSheetView
          style={[
            layout.crop,
            layout.flex_1,
            {
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
            },
          ]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              triggerInterestRate.current?.close();
            }}
            actionText={'Fees, interest & charges'}>
            <ScrollView
              style={[
                layout.fullWidth,
                layout.fullHeight,
                gutters.paddingHorizontal_15,
              ]}>
              <View
                style={[
                  layout.col,
                  layout.fullWidth,
                  layout.fullHeight,
                  gutters.marginTop_20,
                ]}>
                {data.map((item, index) => (
                  <View
                    key={index}
                    style={[layout.flex_1, gutters.paddingHorizontal_5]}>
                    <View style={[layout.row]}>
                      <Text
                        style={[
                          fonts.base,
                          fonts.bold,
                          fonts.size_16,
                          { color: '#2C2C2C', width: '40%' },
                        ]}>
                        {item.label}
                      </Text>
                      <Spacer width={'10%'} />
                      <Text
                        style={[
                          fonts.bold,
                          fonts.size_16,
                          {
                            textAlign: 'left',
                            color: '#2C2C2C',
                            width: '50%',
                          },
                        ]}>
                        {item.value}
                      </Text>
                    </View>
                    {item.subtext && (
                      <Text style={[fonts.size_14, gutters.marginTop_5]}>
                        {item.subtext}
                      </Text>
                    )}
                    <Spacer
                      height={1}
                      style={{
                        borderWidth: moderateScale(1),
                        borderColor: '#DEEBED',
                        marginVertical: 20,
                      }}
                    />
                  </View>
                ))}
              </View>
            </ScrollView>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.EDIT_ADDRESS}
        ref={editAddressRef}
        enableDismissOnClose
        onDismiss={() =>
          editAddressRef &&
          editAddressRef.current &&
          editAddressRef.current.close()
        }
        snapPoints={['60%', '100%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={dismissAll}
            actionText={'Edit Address'}>
            <EditAddress
              defaultGov={task?.data?.form_governorate}
              governorateList={governorateList}
              defaultAddress={task?.data?.form_address_on_id}
              updateAddressData={updateAddressData}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    </View>
  ) : null;

  return currentOnboardingStep ===
    OnboardingForms.CONGRATULATION_SCREEN_MOBILE ? (
    children
  ) : (
    <SafeScreen
      title={'Loan calculator'}
      displayBackIcon
      isDisplayingBottomSheet
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }>
      {children}
    </SafeScreen>
  );
};

const styles = StyleSheet.create({
  congratulationScreenStyle: {
    position: 'absolute',
    left: 0,
    top: -(StatusBar.currentHeight || 0),
    width: Dimensions.get('screen').width,
    height:
      Dimensions.get('screen').height + (StatusBar.currentHeight || 0) + 20,
  },
});

export default LoanSimulationScreen;
