import { useEffect, useRef, useState } from 'react';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { AppScreenProps } from '@/types/navigation';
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
import { Platform, View } from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { FactorType } from '@/store/localStore/loanStore/types';
import { useTranslation } from 'react-i18next';
import ScanConfirm from '@/components/organism/ScanConfirm/ScanConfirm';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { checkTaskNameToEnableStepper } from '../Scanner/UserInformationScreen';
import EditMartialStatus from './BottomSheetsContent/EditMaritalStatus';
import TermsAndConditions from './BottomSheetsContent/TermsAndConditions';
import EditAddress from './BottomSheetsContent/EditAddress';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import LoadingScreen from '../LoadingScreen/LoadingScreen';

const LoanSimulationScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { layout, common } = useTheme();
  const dispatch = useDispatch();
  const { backgrounds, colors } = useTheme();
  const { t } = useTranslation();
  const setTimeout = useTimeout();

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const scanConfirmRef = useRef<BottomSheetModal>(null);

  const [title, setTitle] = useState<string>('Loan calculator');
  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [addressData, setAddressData] = useState(null);
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newRecievedData, setNewReceivedData] = useState<any>();
  const [finalLoader, setFinalLoader] = useState(false);
  const [stepper, setStepper] = useState<StepsProp | null>(null);

  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0,
  );
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );

  useEffect(() => {
    if (task && task.form) {
      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        setStepperObj(taskObject.name as string);
        if (taskObject.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
          finalLoader && setFinalLoader(false);
          // releaseNavigation();
          // setTimeout(() => {
          //   navigation.navigate(Pages.CONGRATS, {
          //     task,
          //   });
          // }, 500);
          //congrats should block nav
        }
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    } else if (task && task.businessCode === 'FAB.ONBOARDING.1' && !task.form) {
      releaseNavigation();
      dispatch(
        AlertModule.actions.showAlertAction({
          type: ErrorMsgTypes.Error,
          message: task.message,
        }),
      );
      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        navigation.navigate(Pages.HOME_SCREEN);
      }, 500);
    } else if (task && task.status) {
      if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(Pages.USER_INFORMATION_SCREEN);
        }, 500);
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
        releaseNavigation();
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Success,
            message: 'Process Submitted Successfully',
          }),
        );
        setTimeout(() => {
          navigation.navigate(Pages.HOME_SCREEN);
        }, 500);
        dispatch(BusinessProcessModule.actions.clearTask());
      }
      releaseNavigation();
      setTimeout(() => {
        navigation.navigate(Pages.HOME_SCREEN);
      }, 500);
      // TODO should navigate on alert hide action
      dispatch(BusinessProcessModule.actions.clearTask());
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
      releaseNavigation();
      setTimeout(() => {
        navigation.navigate(Pages.SCANNER_SCREEN);
      }, 1000);
    }
    setTitle(
      OnboardingFormTitles[currentOnboardingStep as OnboardingForms] ??
        'Loan calculator',
    );
  }, [currentOnboardingStep]);

  useEffect(() => {
    if (currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM) {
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
      academic_year_id: levelDetails?.tuitionFees?.id,
      merchant_branch_id: levelDetails?.id,
      form_marital_status: task?.data?.form_marital_status || '',
      ...(maritalStatus ? { form_updated_marital_status: maritalStatus } : {}),
      form_email: task?.data?.form_email || '',
      form_age: task?.data?.form_age?.toString() || '',
      form_employment_type: task?.data?.form_employment_type || 'S',
      form_first_name: task?.data?.form_first_name || '',
      approved_amount: task?.data?.approved_amount,
      plan: task?.data?.plan || false,
      form_street: task?.data?.form_street || '',
      form_governorate: task?.data?.form_governorate || '',
      form_police_station: task?.data?.form_police_station || '',
      ...(addressData || {}),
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

  const setStepperObj = (taskName: string) => {
    switch (taskName) {
      case OnboardingForms.VALIFY_FORM:
        setStepper([
          { label: 'National ID', status: 'current' },
          { label: 'Personal info', status: 'future' },
          { label: 'Applicant info', status: 'future' },
        ]);
        break;
      case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'current' },
          { label: 'Applicant info', status: 'future' },
        ]);
        break;
      case OnboardingForms.APPLICANT_DETAILS_V0:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Applicant info', status: 'current' },
        ]);
        break;
      case OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Applicant info', status: 'done' },
        ]);
        break;
      default:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'current' },
          { label: 'Applicant info', status: 'future' },
        ]);
        break;
    }
  };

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
        form_email: newRecievedData?.data?.form_email,
        requested_amount: newRecievedData?.data?.requested_amount,
        ...(newRecievedData?.data?.form_employment_type
          ? {
              form_employment_type: newRecievedData?.data?.form_employment_type,
            }
          : {}),
        nbr_dependents: newRecievedData?.data?.nbr_dependents || 0,
        tenor: newRecievedData?.data?.tenor,
        ...(maritalStatus
          ? { form_updated_marital_status: maritalStatus }
          : {}),
        ...(addressData || {}),
        ...(newRecievedData?.data?.form_mobile_number
          ? newRecievedData.data.form_mobile_number
          : {}),
        ...(newRecievedData?.data?.form_password
          ? newRecievedData.data.form_password
          : {}),
      };
    });
  }, [maritalStatus, addressData, newRecievedData]);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);

  const children = (
    <View>
      {stepper && task && checkTaskNameToEnableStepper(task) && (
        <Stepper steps={stepper} />
      )}
      <TaskLoading fallback={<LoadingScreen />}>
        <TaskScreen
          taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
          task={task}
          ocrUser={loanRequestAdditionalData}
          setFinalLoader={setFinalLoader}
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
            ...loanRequestAdditionalData,
            ...userData,
          }}
        />
      </TaskLoading>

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
        snapPoints={['60%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => editAddressRef?.current?.close()}
            actionText={'Edit Address'}>
            <EditAddress
              defaultGov={task?.data?.form_governorate}
              governorateList={governorateList}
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

      <ProcessPaymentLoader
        isVisible={finalLoader}
        title={t('common:processing_infos')}
      />
    </View>
  );

  return (
    <SafeScreen
      title={title}
      displayBackIcon={
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0 ||
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
      }
      customBackAction={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? undefined
          : () => {
              dispatch(
                BusinessProcessModule.actions.continueProcessAction({
                  processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                  request: {
                    additionalData: {
                      ...loanRequestAdditionalData,
                      ...userData,
                      back: true,
                    },
                  },
                  queryParams: {
                    processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                    taskId: task && task?.taskId,
                  },
                  id: task && task?.taskId,
                }),
              );
            }
      }
      isDisplayingBottomSheet
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }
      childrenStyle={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? undefined
          : { paddingHorizontal: 10 }
      }>
      {children}
    </SafeScreen>
  );
};

export default LoanSimulationScreen;
