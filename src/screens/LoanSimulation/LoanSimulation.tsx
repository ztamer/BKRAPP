import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { AppScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import {
  OnboardingForms,
  Workflows,
  OnboardingFormTitles,
  stepperMappings,
  defaultStepper,
} from '@/enums/Workflows';
import {
  getCurrentStepSelector,
  getFinalLoaderSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import {
  setFinalLoaderAction,
  updateOnboardingProcessStepAction,
} from '@/store/localStore/userIdentityStore/action';
import {
  AlertModule,
  LookupModule,
  UserIdentityModule,
} from '@/store/localStore';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { useTranslation } from 'react-i18next';
import { Loader, Spacer, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import { moderateScale } from '@/helpers/dim';
import useOnboardingDataMapper from '@/hooks/onboarding/useOnboardingDataMapper';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import { isIOS } from '@/helpers/utils';
import useCalculatorConfig from '@/hooks/onboarding/useCalculatorConfig';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import {
  ProcessErrorEnum,
  businessCodes,
  exceptionProcessErrorEnum,
  exitReasons,
} from '@/enums/ProcessErrors';
import {
  ProcessExceptionBusinessCode,
  ProcessErrorExitReason,
} from '@/types/schemas/processErrors';
import MaritalStatusBottomSheet from './BottomSheets/MaritalStatusBottomSheet';
import TermsAndConditionsBottomSheet from './BottomSheets/TermsAndConditionsBottomSheet';
import InterestRateBottomSheet from './BottomSheets/InterestRateBottomSheet';
import EditAddressBottomSheet from './BottomSheets/EditAddressBottomSheet';
import TotalLoanAmountBottomSheet from './BottomSheets/TotalLoanAmountBottomSheet';
import IndicativeInterestRateSheet from './BottomSheets/IndicativeInterestRateBottomSheet';
import GoBackBottomSheet from './BottomSheets/GoBackBottomSheet';
import { useIsFocused } from '@react-navigation/core';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import ApplicantDetailsScreen, {
  ApplicantDetailsInitialValue,
} from './ApplicantDetailsScreen';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { LoanRequest } from '@/types/schemas/loan';
import {
  SuccessScreenKey,
  successScreenMap,
} from '@/types/schemas/processSuccess';
import ApplicantDetailsEditMaritalStatus from './BottomSheetsContent/ApplicantDetailsEditMaritalStatus';

//TODO: move to helpers or utils
const checkTaskNameToEnableStepper = (taskFn: any) => {
  const formObj =
    typeof taskFn?.form === 'string'
      ? JSON.parse(taskFn.form as string)
      : taskFn.form;
  const taskName = formObj?.name;
  switch (taskName) {
    case OnboardingForms.VALIFY_FORM:
    case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
    case OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS:
    case OnboardingForms.APPLICANT_DETAILS_V0:
      return true;
      break;
    case OnboardingForms.CONGRATULATION_SCREEN_MOBILE:
      return false;
      break;
    default:
      return false;
      break;
  }
};

const LoanSimulationScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const isFocused = useIsFocused();
  const { t } = useTranslation([
    'common',
    'loan',
    'merchant',
    'formio',
    'process',
  ]);
  const { layout, backgrounds, colors, gutters } = useTheme();
  const { isUserAuthenticated } = useCurrentUser();
  const martialStatusRef = useRef<BottomSheetModal>(null);

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const lastEducationLevelBottomSheetRef = useRef<BottomSheetModal>(null);
  const lastYearSchoolNameBottomSheetRef = useRef<BottomSheetModal>(null);
  const triggerIndicativeInterestRateRef = useRef<BottomSheetModal>(null);
  const triggerTotalLoanAmountRef = useRef<BottomSheetModal>(null);
  const triggerGoBackRef = useRef<BottomSheetModal>(null);

  const [stepper, setStepper] = useState<StepsProp | null>(null);
  const [shouldGoBack, setShouldGoBack] = useState(false);

  const valifySuccessResponse = useSelector(getValifyUserObjectSelector);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const task: Task & {
    businessCode?: ProcessExceptionBusinessCode;
    exitReason?: ProcessErrorExitReason;
    successScreen?: SuccessScreenKey;
    message?: string;
  } = useSelector(BusinessProcessModule.selectors.taskSelector);
  const continueError = useSelector(
    BusinessProcessModule.selectors.continueProcessErrorSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const finalLoaderSelector = useSelector(getFinalLoaderSelector);
  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );
  const termsAndConditionsContent = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );

  const { releaseNavigation, isBlocked } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0 &&
      currentOnboardingStep !== OnboardingForms.ENHANCE_LOAN &&
      currentOnboardingStep !==
        OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS &&
      currentOnboardingStep !== OnboardingForms.PAYMENT_PLAN,
  );
  const { factorIntervalMapper, feesPercentage } = useCalculatorConfig();

  //TODO: move to constants.ts
  const customEvents: { [key: string]: (receivedData: any) => void } = {
    editMaritalStatus: () => editMartialStatusRef?.current?.present(),
    editAddress: () => editAddressRef?.current?.present(),
    triggerInterestRateEvent: () => triggerInterestRate?.current?.present(),
    triggerIndicativeInterestRate: () =>
      triggerIndicativeInterestRateRef?.current?.present(),
    triggerTotalLoanAmount: () => triggerTotalLoanAmountRef?.current?.present(),
    triggerTermsAndConditions: () => termsAndConditionsRef?.current?.present(),
    recalculatePaymentPlan: (receivedData: any) => {
      setLoanRequestMapper((prev: any) => ({
        ...prev,
        school_fees: Math.min(
          Number(receivedData?.data?.school_fees),
          Number(factorIntervalMapper?.MAX_AMT?.value),
        ),
        selectPayload: {
          processInstanceId: task?.processInstanceId || '',
          requestAmount: receivedData?.data?.school_fees
            ? Math.min(
                Number(receivedData?.data.school_fees),
                Number(factorIntervalMapper?.MAX_AMT?.value),
              )
            : Math.min(
                Number(receivedData?.data?.principal_approved_amount),
                Number(factorIntervalMapper?.MAX_AMT?.value),
              ),
        },
      }));
    },
    lastYearSchoolNameBottomSheet: () => {
      lastYearSchoolNameBottomSheetRef?.current?.present();
    },
    lastEducationLevelBottomSheet: () => {
      lastEducationLevelBottomSheetRef?.current?.present();
    },
    maritalStatusBottomSheet: () => {
      martialStatusRef.current?.present();
    },
  };
  const currentFormTitle =
    OnboardingFormTitles[currentOnboardingStep as OnboardingForms];
  const title: string = currentFormTitle
    ? //@ts-ignore-next-line
      t(currentFormTitle, { ns: 'formio' })
    : t('Loan calculator', { ns: 'formio' });
  const shouldSkipUpload =
    task?.data?.calculated_income !== undefined
      ? task?.data?.calculated_income === 'true'
      : loanRequest?.incomes?.length !== 0;

  const isValifyStep = currentOnboardingStep === OnboardingForms.VALIFY_FORM;
  const shouldNotGoBackSteps =
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0;
  const shouldGoBackSteps =
    currentOnboardingStep === OnboardingForms.PAYMENT_PLAN ||
    currentOnboardingStep === OnboardingForms.ENHANCE_LOAN;
  const shouldChangeBGColor =
    currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM;
  const shouldNotAddPaddingBottom =
    currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM ||
    currentOnboardingStep === OnboardingForms.PAYMENT_PLAN ||
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0;
  const shouldDisplayBackIcon =
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0 ||
    currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM;
  const shouldDisplayCloseIcon =
    currentOnboardingStep === OnboardingForms.ENHANCE_LOAN ||
    currentOnboardingStep === OnboardingForms.PAYMENT_PLAN ||
    currentOnboardingStep === OnboardingForms.POOR_UPLOAD_DOC ||
    currentOnboardingStep === OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS;
  const shouldDisplayLoader =
    task?.data?.form_name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE ||
    (currentOnboardingStep === OnboardingForms.VALIFY_FORM &&
      !route?.params?.isDoneScanning) ||
    (task?.data?.form_name === OnboardingForms.POOR_UPLOAD_DOC &&
      route?.params?.isDoneScanning);
  const shouldDisplayAdditionalDetailsForm =
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0;

  const {
    loanRequestMapper: loanRequestAdditionalData,
    setLoanRequestMapper,
    maritalStatus,
    newReceivedData,
    addressData,
    valifyMaritalStatus,
    setAddressData,
    setValifyMaritalStatus,
    setMaritalStatus,
    handleCustomEvent,
  } = useOnboardingDataMapper(customEvents);

  useEffect(() => {
    if (termsAndConditionsContent) {
      return;
    }

    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE OLD',
      }),
    );
  }, []);

  useEffect(() => {
    if (
      currentOnboardingStep &&
      currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM
    ) {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    }
  }, [navigation, currentOnboardingStep]);

  useEffect(() => {
    const showTab = navigation.addListener('beforeRemove', () => {
      if (isBlocked) {
        return;
      }
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);

  useEffect(() => {
    dispatch(setFinalLoaderAction(false));
  }, [continueError]);

  useEffect(() => {
    if (!task) return;
    if (!isFocused) return;

    const {
      form,
      data,
      businessCode,
      message,
      status,
      exitReason,
      successScreen,
    } = task;

    const handleProcessError = (
      errorType: ProcessErrorEnum,
      errorMessage?: string,
    ) => {
      releaseNavigation();
      setTimeout(() => {
        navigation.replace(Pages.PROCESS_ERROR, {
          errorType,
          errorMessage,
        });
        dispatch(BusinessProcessModule.actions.clearTask());
        dispatch(updateOnboardingProcessStepAction(null));
      }, 500);
    };

    const handleExitReason = (
      currentExitReason: ProcessErrorExitReason | undefined,
    ) => {
      if (currentExitReason && exitReasons.includes(currentExitReason)) {
        handleProcessError(exceptionProcessErrorEnum[currentExitReason]);
      }
    };

    const handleStatusFinished = () => {
      handleExitReason(exitReason);
    };

    const handleStatusOpened = () => {
      if (successScreen && successScreenMap[successScreen]) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(
            successScreenMap[successScreen],
            successScreen === ('payment_plan' as SuccessScreenKey)
              ? {
                  isDelinquent: loanRequestAdditionalData?.isDelinquent,
                  hasUpdatedAddress:
                    loanRequestAdditionalData?.hasUpdatedAddress,
                  userName: loanRequestAdditionalData?.form_first_name,
                }
              : undefined,
          );
        }, 500);
        setTimeout(() => {
          dispatch(BusinessProcessModule.actions.clearTask());
        }, 600);
      }

      handleExitReason(exitReason);
    };

    const handleAlertForStatus = () => {
      if (status && status !== 'OPENED') {
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Process,
            message: status,
          }),
        );
        dispatch(BusinessProcessModule.actions.clearTask());
      }
    };

    const handleTaskForm = () => {
      if (typeof form === 'string') {
        const taskObject: Record<string, any> & { name: string } =
          JSON.parse(form);
        setStepperObj(taskObject?.name, setStepper);

        if (taskObject?.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
          if (finalLoaderSelector) {
            dispatch(setFinalLoaderAction(false));
          }
          releaseNavigation();
          setTimeout(() => {
            navigation.replace(Pages.CONGRATS);
          }, 500);
        }
        dispatch(updateOnboardingProcessStepAction(taskObject?.name));
      } else if (form) {
        dispatch(
          updateOnboardingProcessStepAction(
            (form as Record<string, any> & { name: string }).name,
          ),
        );
      }
    };

    const handleBusinessCodeProcessError = (
      currentBusinessCode: ProcessExceptionBusinessCode | undefined,
      currentForm: string | undefined,
      currentMessage: string | undefined,
    ) => {
      if (
        currentBusinessCode &&
        businessCodes.includes(currentBusinessCode) &&
        !currentForm
      ) {
        handleProcessError(
          exceptionProcessErrorEnum[currentBusinessCode],
          currentMessage,
        );
      }
    };

    if (
      data?.form_name === OnboardingForms.POOR_UPLOAD_DOC &&
      !route?.params?.isDoneEnhancingPoor
    ) {
      dispatch(setFinalLoaderAction(false));
      releaseNavigation();
      setTimeout(() => {
        navigation.navigate(Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN);
      }, 500);
    } else {
      handleTaskForm();
      handleBusinessCodeProcessError(businessCode, form, message);
      if (status === 'FINISHED') {
        handleStatusFinished();
      } else if (status === 'OPENED') {
        handleStatusOpened();
      } else {
        handleAlertForStatus();
      }
    }
  }, [task, route?.params?.isDoneEnhancingPoor, isFocused]);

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
    if (isValifyStep) {
      if (valifySuccessResponse === null && !route?.params?.isDoneScanning) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(Pages.SCANNER_SCREEN);
        }, 1000);
      }
    }
  }, [isValifyStep, valifySuccessResponse, route?.params?.isDoneScanning]);

  const setStepperObj = (
    taskName: string,
    stepperSetter: Dispatch<SetStateAction<StepsProp | null>>,
  ) => {
    const updateStepper = stepperMappings[taskName] || defaultStepper;
    updateStepper(stepperSetter);
  };

  const updateMaritalStatus = (
    newMaritalStatus: MARITAL_STATUSES | undefined,
  ) => {
    setMaritalStatus(newMaritalStatus);
    setTimeout(() => {
      editMartialStatusRef.current?.close();
    }, 500);
  };

  const updateAddressData = (values: {
    form_updated_governorate?: string | undefined;
    form_updated_police_station?: string | undefined;
    form_updated_street?: string | undefined;
    form_address_on_id: string;
  }) => {
    setAddressData(values);
    editAddressRef?.current?.close();
  };

  const customBackAction = shouldNotGoBackSteps
    ? () => {
        triggerGoBackRef?.current?.present();
      }
    : undefined;

  const customCloseAction = shouldGoBackSteps
    ? () => {
        triggerGoBackRef?.current?.present();
        if (isUserAuthenticated) {
          setShouldGoBack(true);
        }
      }
    : undefined;

  const children =
    shouldDisplayAdditionalDetailsForm && loanRequestAdditionalData ? (
      <View
        style={{
          flex: 1,
        }}>
        {stepper && task && checkTaskNameToEnableStepper(task) && (
          <View
            style={[gutters.paddingHorizontal_20, gutters.paddingBottom_16]}>
            <Stepper steps={stepper} />
          </View>
        )}
        <ApplicantDetailsScreen
          initialValues={
            loanRequestAdditionalData as ApplicantDetailsInitialValue
          }
          handleCustomEvent={handleCustomEvent}
          lastEducationLevelBottomSheetRef={lastEducationLevelBottomSheetRef}
          lastYearSchoolNameBottomSheetRef={lastYearSchoolNameBottomSheetRef}
          newReceivedData={newReceivedData}
          setLoanRequestMapper={setLoanRequestMapper}
        />
      </View>
    ) : (
      <View
        style={{
          marginTop: shouldChangeBGColor ? moderateScale(-27) : undefined,
          flex: 1,
        }}>
        {stepper && task && checkTaskNameToEnableStepper(task) && (
          <View
            style={[gutters.paddingHorizontal_20, gutters.paddingBottom_16]}>
            <Stepper steps={stepper} />
          </View>
        )}
        <View style={{}}>
          <TaskLoading
            fallback={
              <View
                style={[
                  layout.fullHeight,
                  layout.fullWidth,
                  layout.justifyCenter,
                  layout.itemsCenter,
                ]}>
                <Loader />
              </View>
            }>
            <TaskScreen
              taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
              task={task}
              ocrUser={loanRequestAdditionalData}
              onCustomEvent={handleCustomEvent}
              bgColor={shouldChangeBGColor ? colors.surfaceLime : undefined}
              submissionData={{
                ...loanRequestAdditionalData,
                shouldSkipUpload,
              }}
            />
          </TaskLoading>
        </View>
      </View>
    );

  if (shouldDisplayLoader) {
    return (
      <View
        style={[
          layout.fullHeight,
          layout.fullWidth,
          layout.justifyCenter,
          layout.itemsCenter,
        ]}>
        <Loader />
      </View>
    );
  }

  return (
    <>
      <SafeScreen
        style={[
          shouldChangeBGColor ? backgrounds.surfaceLime : undefined,
          {
            paddingBottom: shouldNotAddPaddingBottom ? 0 : moderateScale(50),
          },
        ]}
        title={title}
        displayBackIcon={shouldDisplayBackIcon}
        displayCloseIcon={shouldDisplayCloseIcon}
        customBackAction={customBackAction}
        customCloseAction={customCloseAction}
        isDisplayingBottomSheet>
        {children}

        {isIOS && <Spacer height={30} />}

        <MaritalStatusBottomSheet
          ref={editMartialStatusRef}
          defaultValue={
            maritalStatus ||
            (task?.data?.form_updated_marital_status
              ? task?.data?.form_updated_marital_status
              : task?.data?.form_marital_status)
          }
          onChange={updateMaritalStatus}
        />

        <BottomSheetContainer
          name={'TEST'}
          ref={martialStatusRef}
          enableDismissOnClose
          onDismiss={() =>
            martialStatusRef &&
            martialStatusRef.current &&
            martialStatusRef.current.close()
          }
          snapPoints={['50%']}>
          <BottomSheetScrollView style={[layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                martialStatusRef.current?.close();
              }}
              actionText={'Edit martial'}>
              <ApplicantDetailsEditMaritalStatus
                defaultValue={valifyMaritalStatus}
                onChange={(value: string) => {
                  setValifyMaritalStatus(value);
                  martialStatusRef.current?.close();
                }}
              />
            </CombinedHeaderLayout>
          </BottomSheetScrollView>
        </BottomSheetContainer>
        <TermsAndConditionsBottomSheet ref={termsAndConditionsRef} />
        <InterestRateBottomSheet ref={triggerInterestRate} />
        <EditAddressBottomSheet
          ref={editAddressRef}
          defaultGov={
            addressData?.form_updated_governorate ??
            task?.data?.form_governorate
          }
          defaultArea={
            addressData?.form_updated_police_station ??
            task?.data?.form_police_station
          }
          defaultStreet={
            addressData?.form_updated_street ?? task?.data?.form_street
          }
          governorateList={governorateList}
          updateAddressData={updateAddressData}
        />
        <TotalLoanAmountBottomSheet
          ref={triggerTotalLoanAmountRef}
          feesPercentage={feesPercentage}
        />
        <IndicativeInterestRateSheet
          ref={triggerIndicativeInterestRateRef}
          feesPercentage={feesPercentage}
        />
        <GoBackBottomSheet
          ref={triggerGoBackRef}
          screenName={route?.params?.previousScreenName}
          onPress={() => {
            dispatch(
              BusinessProcessModule.actions.continueProcessAction({
                processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                request: {
                  additionalData: {
                    back: 'true',
                    form_updated_marital_status:
                      task?.data?.same_marital_status === 'true'
                        ? task?.data?.form_marital_status
                        : task?.data?.form_updated_marital_status,
                  },
                },
                queryParams: {
                  processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                  taskId: task && task?.taskId,
                },
                id: task && task?.taskId,
              }),
            );
            triggerGoBackRef.current?.close();
            if (shouldGoBack) {
              navigation.pop();
              setTimeout(() => {
                setShouldGoBack(false);
              }, 300);
            }
          }}
        />
      </SafeScreen>
      {finalLoaderSelector && (
        <ProcessPaymentLoader
          isVisible={finalLoaderSelector}
          title={t('processing_infos')}
        />
      )}
    </>
  );
};

export default LoanSimulationScreen;
