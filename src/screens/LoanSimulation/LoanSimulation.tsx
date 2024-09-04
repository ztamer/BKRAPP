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
import {
  OnboardingForms,
  Workflows,
  OnboardingFormTitles,
} from '@/enums/Workflows';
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
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { FactorType } from '@/store/localStore/loanStore/types';
import TermsAndConditions from './TermsAndConditions';
import { useTranslation } from 'react-i18next';
import ScanConfirm from '@/components/organism/ScanConfirm/ScanConfirm';

const LoanSimulationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { layout, common } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  const dispatch = useDispatch();
  const { backgrounds, colors } = useTheme();
  const { t } = useTranslation();
  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const scanConfirmRef = useRef<BottomSheetModal>(null);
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

  const [title, setTitle] = useState<string>('Loan calculator');
  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [addressData, setAddressData] = useState(null);
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newRecievedData, setNewReceivedData] = useState<any>();

  useEffect(() => {
    if (task && task.form) {
      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    } else if (task && task.businessCode === 'FAB.ONBOARDING.1' && !task.form) {
      dispatch(
        AlertModule.actions.showAlertAction({
          type: ErrorMsgTypes.Error,
          message: task.message,
        }),
      );
      dispatch(BusinessProcessModule.actions.clearTask());
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        }),
      );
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
        dispatch(BusinessProcessModule.actions.clearTask());
      }
      if (task.status === 'OPENED') {
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Success,
            message: 'Process Submitted Successfully',
          }),
        );
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: 'Home' }],
          }),
        );
        dispatch(BusinessProcessModule.actions.clearTask());
      }
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        }),
      ); // TODO should navigate on alert hide action
      if (
        task?.data?.approved_amount &&
        Number(task?.data?.approved_amount) > 0
      ) {
        setUserData((prev: any) => {
          return {
            ...prev,
            approved_amount: task?.data?.approved_amount,
            principal_approved_amount: task?.data?.principal_approved_amount,
            school_fees: Number(task?.data?.principal_approved_amount),
          };
        });
      }
    }
  }, [task]);

  useEffect(() => {
    dispatch(getCalculatorConfigAction({ name: 'EDUCATION_LOAN' }));
    dispatch(
      LookupModule.actions.getGovernorateAction({
        category: 'governorate_list',
        name: 'governorates',
        depth: 1,
      }),
    );
  }, []);

  useEffect(() => {
    if (
      currentOnboardingStep &&
      currentOnboardingStep !== OnboardingForms.REGISTRATION_FORM &&
      currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      (currentOnboardingStep === OnboardingForms.VALIFY_FORM ||
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS)
    ) {
      navigation.replace(Pages.SCANNER_SCREEN);
    }
    setTitle(
      OnboardingFormTitles[currentOnboardingStep as OnboardingForms] ??
        'Loan calculator',
    );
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
    const payload = {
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
      approved_amount: task?.data?.approved_amount,
      plan: task?.data?.plan || false,
      ...(addressData || {}),
      school_fees: Number(task?.data?.principal_approved_amount),
      requested_amount: task?.data?.requested_amount,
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

    return payload;
  };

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

  useEffect(() => {
    if (calculatorConfigSelecor) {
      setUserData(prev => {
        return {
          ...prev,
          admin_fees: factorMapper?.FEES_PERCENTAGE,
          requested_min_value: factorIntervalMapper?.LA.startValue,
          interest_rate: factorMapper?.TI,
          formula: formulasMapper && formulasMapper['Education Simulator'],
        };
      });
    }
  }, [calculatorConfigSelecor]);

  const loanRequestAdditionalData = loanRequestMapper();

  useEffect(() => {
    setUserData(prev => {
      return {
        ...prev,
        form_updated_marital_status: maritalStatus,
        form_email: newRecievedData?.data?.form_email,
      };
    });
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
          receivedData && setNewReceivedData(receivedData);
          if (type === 'applyLoan') {
            scanConfirmRef?.current?.present();
          } else if (type === 'editMaritalStatus') {
            editMartialStatusRef?.current?.present();
          } else if (type === 'editAddress') {
            editAddressRef?.current?.present();
          } else if (type === 'triggerInterestRateEvent') {
            triggerInterestRate?.current?.present();
          } else if (type === 'triggerTermsAndConditions') {
            termsAndConditionsRef?.current?.present();
          } else if (type === 'recalculatePaymentPlan') {
            setUserData((prev: any) => {
              return {
                ...prev,
                selectPayload: {
                  processInstanceId: task?.processInstanceId || '',
                  requestAmount: Number(receivedData?.data?.school_fees),
                },
                school_fees: Number(receivedData?.data?.school_fees),
              };
            });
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
          ...userData,
        }}
      />
      <BottomSheetContainer
        name={Modals.EDIT_MARTIAL_STATUS}
        ref={editMartialStatusRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => editMartialStatusRef.current?.close()}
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
                setTimeout(() => {
                  editMartialStatusRef.current?.close();
                }, 1000);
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
        enableDismissOnClose
        handleComponent={() => null}
        onDismiss={() =>
          triggerInterestRate &&
          triggerInterestRate.current &&
          triggerInterestRate.current.close()
        }
        snapPoints={['80%']}>
        <IntrestRateContent
          handleClose={() => triggerInterestRate?.current?.close()}
        />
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

      <BottomSheetContainer
        name={Modals.SCAN_CONFIRM}
        ref={scanConfirmRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => scanConfirmRef.current?.close()}
        snapPoints={['50%', '50%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => scanConfirmRef.current?.close()}
            actionText={'For a faster process'}>
            <ScanConfirm
              onPress={() => {
                console.log('dimissing');

                scanConfirmRef.current?.close();
                setTimeout(() => {
                  dispatch(
                    BusinessProcessModule.actions.startProcessAction({
                      processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                      request: {
                        additionalData: {
                          ...newRecievedData.data,
                        },
                      },
                    }),
                  );
                }, 300);
              }}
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
      title={title}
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
