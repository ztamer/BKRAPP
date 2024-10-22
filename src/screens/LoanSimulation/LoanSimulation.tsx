import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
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
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { useTranslation } from 'react-i18next';
import { Loader, Spacer, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import EditMartialStatus from './BottomSheetsContent/EditMaritalStatus';
import TermsAndConditions from './BottomSheetsContent/TermsAndConditions';
import EditAddress from './BottomSheetsContent/EditAddress';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import { moderateScale } from '@/helpers/dim';
import useOnboardingDataMapper from '@/hooks/onboarding/useOnboardingDataMapper';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import SelectLastYearSchoolName from './BottomSheetsContent/SelectLastYearSchoolName';
import SelectLastEducationLevel from './BottomSheetsContent/SelectLastEducationLevel';
import { CloseIcon, BackArrowIcon } from '@/components/atoms/Icons';
import { BaseText, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { MerchantBranch } from '@/types/schemas/applicantDetailsTypes';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { BaseButton } from '@/components/atoms';
import useApplicantDetailsSelectData from '@/hooks/onboarding/useApplicantDetailsSelectData';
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

type SuccessScreenKey = 'enhance_doc' | 'upload_doc' | 'payment_plan';

type SuccessScreenPages =
  | Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN
  | Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS
  | Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN;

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

const successScreenMap: Record<SuccessScreenKey, SuccessScreenPages> = {
  enhance_doc: Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN,
  upload_doc: Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS,
  payment_plan: Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN,
};

const LoanSimulationScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation(['common', 'loan', 'merchant', 'formio']);
  const { layout, common, backgrounds, colors, gutters, fonts } = useTheme();

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const lastEducationLevelBottomSheetRef = useRef<BottomSheetModal>(null);
  const lastYearSchoolNameBottomSheetRef = useRef<BottomSheetModal>(null);
  const triggerIndicativeInterestRate = useRef<BottomSheetModal>(null);
  const triggerTotalLoanAmount = useRef<BottomSheetModal>(null);
  const triggerGoBack = useRef<BottomSheetModal>(null);

  const [stepper, setStepper] = useState<StepsProp | null>(null);

  // This section is used for the factors and calculator configuration

  const calculatorConfig = useSelector(getCalculatorSelector);

  const extractFactor = (
    factorName: string,
  ): { startValue: string; endValue: string } | string | undefined => {
    const factor = calculatorConfig?.factors?.find(
      factorItem => factorItem?.name === factorName,
    );

    if (!factor) {
      return undefined;
    }
    if (factor?.type === FactorType.IntervalFactor) {
      const { startValue, endValue } = factor;
      return { startValue, endValue };
    }
    if (factor?.type === FactorType.UniqueValueFactor) {
      return factor?.value;
    }
    return undefined;
  };

  const feesPercentage = extractFactor?.('FEES_PERCENTAGE') ?? 0;

  // end of factors and calculator configuration

  const valifySuccessResponse = useSelector(getValifyUserObjectSelector);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );
  const task: Task & {
    businessCode?: ProcessExceptionBusinessCode;
    exitReason?: ProcessErrorExitReason;
    successScreen?: SuccessScreenKey;
  } = useSelector(BusinessProcessModule.selectors.taskSelector);
  const continueError = useSelector(
    BusinessProcessModule.selectors.continueProcessErrorSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const finalLoaderSelector = useSelector(getFinalLoaderSelector);

  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0 &&
      currentOnboardingStep !== OnboardingForms.ENHANCE_LOAN &&
      currentOnboardingStep !==
        OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS,
  );
  const { factorIntervalMapper } = useCalculatorConfig();

  const customEvents: { [key: string]: (receivedData: any) => void } = {
    editMaritalStatus: () => editMartialStatusRef?.current?.present(),
    editAddress: () => editAddressRef?.current?.present(),
    triggerInterestRateEvent: () => triggerInterestRate?.current?.present(),
    triggerIndicativeInterestRate: () =>
      triggerIndicativeInterestRate?.current?.present(),
    triggerTotalLoanAmount: () => triggerTotalLoanAmount?.current?.present(),
    triggerTermsAndConditions: () => termsAndConditionsRef?.current?.present(),
    recalculatePaymentPlan: (receivedData: any) => {
      setLoanRequestMapper((prev: any) => ({
        ...prev,
        school_fees: Math.min(
          Number(receivedData.data?.principal_approved_amount),
          Number(factorIntervalMapper?.MAX_AMT?.value),
        ),
        selectPayload: {
          processInstanceId: task?.processInstanceId || '',
          requestAmount: receivedData?.data?.school_fees
            ? Math.min(
                Number(receivedData.data.school_fees),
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
  };
  const title =
    OnboardingFormTitles[currentOnboardingStep as OnboardingForms] ??
    'Loan calculator';

  const {
    loanRequestMapper: loanRequestAdditionalData,
    setLoanRequestMapper,
    maritalStatus,
    newReceivedData,
    setAddressData,
    setMaritalStatus,
    handleCustomEvent,
  } = useOnboardingDataMapper(customEvents);
  const {
    schoolsList,
    academicYear,
    lastAcademicYearId,
    lastMerchantBranchId,
    defaultAcademicYears,
    fetchSchoolsList,
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
  } = useApplicantDetailsSelectData({ newReceivedData, setLoanRequestMapper });

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);

  useEffect(() => {
    const showTab = navigation.addListener('blur', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);

  useEffect(() => {
    if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
      fetchSchoolsList();
    }
  }, [currentOnboardingStep]);

  useEffect(() => {
    dispatch(setFinalLoaderAction(false));
  }, [continueError]);

  useEffect(() => {
    if (!task) return;

    const { form, data, businessCode, status, exitReason, successScreen } =
      task;

    const handleProcessError = (errorType: ProcessErrorEnum) => {
      releaseNavigation();
      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        navigation.navigate(Pages.PROCESS_ERROR, { errorType });
      }, 500);
    };

    const handleStatusFinished = () => {
      if (exitReason && exitReasons.includes(exitReason)) {
        handleProcessError(exceptionProcessErrorEnum[exitReason]);
      }
    };

    const handleStatusOpened = () => {
      if (successScreen) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(successScreenMap[successScreen]);
        }, 500);
        dispatch(BusinessProcessModule.actions.clearTask());
      }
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

    const handleBusinessCodeProcessError = () => {
      if (businessCode && businessCodes.includes(businessCode) && !form) {
        handleProcessError(exceptionProcessErrorEnum[businessCode]);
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
      handleBusinessCodeProcessError();
      if (status === 'FINISHED') {
        handleStatusFinished();
      } else if (status === 'OPENED') {
        handleStatusOpened();
      } else {
        handleAlertForStatus();
      }
    }
  }, [task, route?.params?.isDoneEnhancingPoor]);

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
    if (currentOnboardingStep === OnboardingForms.VALIFY_FORM) {
      if (valifySuccessResponse === null && !route?.params?.isDoneScanning) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(Pages.SCANNER_SCREEN);
        }, 500);
      }
    }

    // if (
    //   currentOnboardingStep !== OnboardingForms.PAYMENT_PLAN &&
    //   task?.data?.approved_amount &&
    //   Number(task?.data?.approved_amount) > 0
    // ) {
    //   setLoanRequestMapper((prev: any) => ({
    //     ...prev,
    //     selectPayload: {
    //       processInstanceId: task?.processInstanceId || '',
    //       requestAmount: Number(task?.data?.principal_approved_amount),
    //     },
    //     school_fees: Number(task?.data?.principal_approved_amount),
    //     principal_approved_amount: task?.data?.principal_approved_amount,
    //   }));
    // }
  }, [
    currentOnboardingStep,
    valifySuccessResponse,
    route?.params?.isDoneScanning,
  ]);

  useEffect(() => {
    const hideTab = navigation.addListener('focus', () => {
      if (currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM) {
        navigation.getParent()?.setOptions({
          tabBarStyle: {
            display: 'none',
          },
        });
      }
    });
    return hideTab;
  }, [navigation, currentOnboardingStep]);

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

  const updateAddressData = (values: Record<string, string>) => {
    setAddressData(values);
    editAddressRef?.current?.close();
  };

  const customBackAction =
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0
      ? () => {
          triggerGoBack?.current?.present();
        }
      : undefined;

  const renderBottomSheets = (
    <>
      {/* Marital status bottomsheet */}
      <BottomSheetContainer
        name={Modals.EDIT_MARTIAL_STATUS}
        ref={editMartialStatusRef}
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
            actionText={t('EDIT_MARITAL_STATUS')}>
            <EditMartialStatus
              defaultValue={maritalStatus ?? task?.data?.form_marital_status}
              onChange={updateMaritalStatus}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      {/* Terms and conditions */}
      <BottomSheetContainer
        name={Modals.TERMS_AND_CONDITIONS}
        ref={termsAndConditionsRef}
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
            actionText={t('formio:Terms & conditions')}>
            <TermsAndConditions termsAndConditions={termsAndConditions} />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      {/* Interest rate bottomsheet */}
      <BottomSheetContainer
        name={Modals.TRIGGER_INTEREST_RATE}
        ref={triggerInterestRate}
        enableDismissOnClose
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

      {/* Edit address bottomsheet */}
      <BottomSheetContainer
        name={Modals.EDIT_ADDRESS}
        ref={editAddressRef}
        enableDismissOnClose
        onDismiss={() => editAddressRef?.current?.close()}
        snapPoints={['72%']}>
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
      </BottomSheetContainer>

      {/* lastYearSchoolName BottomSheet */}
      <BottomSheetContainer
        name={Modals.LAST_YEAR_SCHOOL_NAME}
        ref={lastYearSchoolNameBottomSheetRef}
        enableDismissOnClose
        onDismiss={() => lastYearSchoolNameBottomSheetRef?.current?.close()}
        snapPoints={['60%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            layout.row,
            layout.justifyBetween,
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={'left'}
            style={[{ fontSize: moderateScale(20) }]}>
            {t('merchant:select_last_year_school')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => lastYearSchoolNameBottomSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>
        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <SelectLastYearSchoolName
            onChange={value => {
              if (value) handleLastYearSchoolSelection(value);
              setTimeout(() => {
                lastYearSchoolNameBottomSheetRef?.current?.close();
              }, 1000);
            }}
            defaultValue={lastMerchantBranchId}
            options={
              schoolsList
                ? schoolsList?.map((item: MerchantBranch) => ({
                    value: item.id,
                    key: item.merchant.nameEn,
                  }))
                : []
            }
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>

      {/* lastEducationLevelBottomSheet */}
      <BottomSheetContainer
        name={Modals.LAST_EDUCATION_LEVEL}
        ref={lastEducationLevelBottomSheetRef}
        enableDismissOnClose
        onDismiss={() => lastEducationLevelBottomSheetRef?.current?.close()}
        snapPoints={['60%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            layout.row,
            layout.justifyBetween,
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={'left'}
            style={[{ fontSize: moderateScale(20) }]}>
            {t('merchant:select_last_year_school_grade')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => lastEducationLevelBottomSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>
        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <SelectLastEducationLevel
            defaultValue={lastAcademicYearId?.toString()}
            onChange={value => {
              if (value) handleLastEducationLevelSelection(value);
              setTimeout(() => {
                lastEducationLevelBottomSheetRef?.current?.close();
              }, 1000);
            }}
            options={
              defaultAcademicYears && defaultAcademicYears.length !== 0
                ? defaultAcademicYears
                : academicYear ?? []
            }
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>

      {/* Total Loan amount bottomsheet */}
      <BottomSheetContainer
        name={Modals.TOTAL_LOAN_AMOUNT}
        ref={triggerTotalLoanAmount}
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        enableDismissOnClose
        backDropColor={'black'}
        onDismiss={() => {}}
        snapPoints={['50%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Total_Amount')}
          isLoading={false}
          handleClose={() => triggerTotalLoanAmount?.current?.close()}>
          <View style={gutters.marginHorizontal_16}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              This is the amount adjusted to cover both your desired disbursed
              amount and the{' '}
              <Text style={[fonts.bold, { color: 'black' }]}>
                {Number(feesPercentage ?? 0) * 100}%
              </Text>{' '}
              admin fee.
              {'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              For example, if you need EGP 10,000 disbursed to you, your total
              loan amount is adjusted to approximately EGP 10,256.41. After the
              2.5% fee (EGP 256.41) is deducted, you will receive a disbursed
              amount of EGP 10,000.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>

      {/* Indicative Interest Rate bottomsheet */}
      <BottomSheetContainer
        name={Modals.INDICATIVE_INTEREST_RATE}
        ref={triggerIndicativeInterestRate}
        enableDismissOnClose
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        snapPoints={['40%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Indicative_Interest_Rate')}
          isLoading={false}
          handleClose={() => {
            triggerIndicativeInterestRate?.current?.close();
          }}>
          <View style={gutters.paddingHorizontal_14}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              The actual interest rate for your loan will be determined at the
              time of loan booking, depending on your profile.{'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              This rate is applied to the total loan amount, including the
              desired disbursed amount and the
              <Text style={[fonts.bold, { color: 'black' }]}>
                {Number(feesPercentage ?? 0) * 100}%
              </Text>{' '}
              admin fee.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>

      {/* Go back bottomsheet */}
      <BottomSheetContainer
        name={Modals.GO_BACK}
        ref={triggerGoBack}
        enableDismissOnClose
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        snapPoints={['40%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Go_back', {
            x: 'Personal Information ?',
          })}
          isLoading={false}
          handleClose={() => {
            triggerGoBack?.current?.close();
          }}>
          <View style={[gutters.paddingHorizontal_16]}>
            <BaseText textAlign={'left'} style={[fonts.size_16, fonts.gray500]}>
              Are you sure you want to go back ? You will need to fill your
              personal information again
            </BaseText>

            <View>
              <BaseButton
                label={t('GO_BACK')}
                onPress={() => {
                  dispatch(
                    BusinessProcessModule.actions.continueProcessAction({
                      processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                      request: {
                        additionalData: {
                          back: 'true',
                        },
                      },
                      queryParams: {
                        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                        taskId: task && task?.taskId,
                      },
                      id: task && task?.taskId,
                    }),
                  );
                }}
                style={[
                  layout.fullWidth,
                  backgrounds.red400,
                  gutters.marginTop_20,
                  { alignSelf: 'center' },
                ]}
                labelStyle={[fonts.size_18]}
                withShadow
                leftIcon={<BackArrowIcon />}
              />
            </View>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
    </>
  );

  const children = (
    <View
      style={{
        marginTop:
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
            ? moderateScale(-27)
            : undefined,
        flex: 1,
      }}>
      {stepper && task && checkTaskNameToEnableStepper(task) && (
        <View style={[gutters.paddingHorizontal_20, gutters.paddingBottom_16]}>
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
            bgColor={
              currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
                ? colors.surfaceLime
                : undefined
            }
            submissionData={{
              ...loanRequestAdditionalData,
            }}
          />
        </TaskLoading>
      </View>
    </View>
  );

  if (
    task?.data?.form_name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE ||
    (currentOnboardingStep === OnboardingForms.VALIFY_FORM &&
      !route?.params?.isDoneScanning) ||
    (task?.data?.form_name === OnboardingForms.POOR_UPLOAD_DOC &&
      route?.params?.isDoneScanning)
  ) {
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
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
            ? backgrounds.surfaceLime
            : undefined,
          {
            paddingBottom:
              currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM ||
              currentOnboardingStep === OnboardingForms.PAYMENT_PLAN
                ? 0
                : moderateScale(50),
          },
        ]}
        title={title}
        displayBackIcon={
          currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0 ||
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
        }
        displayCloseIcon={
          currentOnboardingStep === OnboardingForms.ENHANCE_LOAN
        }
        customBackAction={customBackAction}
        isDisplayingBottomSheet>
        {children}
        {isIOS && <Spacer height={30} />}
        {renderBottomSheets}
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
