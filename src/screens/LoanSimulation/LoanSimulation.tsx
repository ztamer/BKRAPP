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
import { KeyboardAvoidingView, View } from 'react-native';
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
import useBlockNavigation from '@/hooks/useBlockNavigation';
import { Loader, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import EditMartialStatus from './BottomSheetsContent/EditMaritalStatus';
import TermsAndConditions from './BottomSheetsContent/TermsAndConditions';
import EditAddress from './BottomSheetsContent/EditAddress';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import { moderateScale } from '@/helpers/dim';
import useOnboardingDataMapper from '@/hooks/useOnboardingDataMapper';
import {
  ProcessErrorBusinessCode,
  ProcessErrorExitReason,
  exceptionProcessErrorEnum,
} from './FeedbackScreens/ProcessErrorScreen';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import SelectLastYearSchoolName from './BottomSheetsContent/SelectLastYearSchoolName';
import SelectLastEducationLevel from './BottomSheetsContent/SelectLastEducationLevel';
import { CloseIcon } from '@/components/atoms/Icons';
import { BaseText, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { MerchantBranch } from '@/types/schemas/applicantDetailsTypes';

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

const LoanSimulationScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation();
  const { layout, common, backgrounds, colors, gutters } = useTheme();

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const lastEducationLevelBottomSheetRef = useRef<BottomSheetModal>(null);
  const lastYearSchoolNameBottomSheetRef = useRef<BottomSheetModal>(null);

  const [stepper, setStepper] = useState<StepsProp | null>(null);

  const valifySuccessResponse = useSelector(getValifyUserObjectSelector);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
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

  const customEvents: { [key: string]: (receivedData: any) => void } = {
    editMaritalStatus: () => editMartialStatusRef?.current?.present(),
    editAddress: () => editAddressRef?.current?.present(),
    triggerInterestRateEvent: () => triggerInterestRate?.current?.present(),
    triggerTermsAndConditions: () => termsAndConditionsRef?.current?.present(),
    recalculatePaymentPlan: (receivedData: any) => {
      setUserData((prev: any) => ({
        ...prev,
        selectPayload: {
          processInstanceId: task?.processInstanceId || '',
          requestAmount: Number(receivedData?.data?.school_fees),
        },
        school_fees: Number(receivedData?.data?.school_fees),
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
    userData,
    setUserData,
    maritalStatus,
    setAddressData,
    setMaritalStatus,
    handleCustomEvent,
    fetchSchoolsList,
    schoolsList,
    academicYear,
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
    lastAcademicYearId,
    lastMerchantBranchId,
    defaultAcademicYears,
  } = useOnboardingDataMapper(customEvents);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
    return () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    };
  }, []);

  useEffect(() => {
    if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
      fetchSchoolsList();
    }
  }, [currentOnboardingStep]);

  useEffect(() => {
    dispatch(setFinalLoaderAction(false));
  }, [continueError]);

  useEffect(() => {
    if (task && task.form) {
      if (
        task?.data?.form_name === 'POOR_UPLOAD_DOC' &&
        !route?.params?.isDoneEnhancingPoor
      ) {
        dispatch(setFinalLoaderAction(false));
        releaseNavigation();

        setTimeout(() => {
          navigation.navigate(Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN);
        }, 500);
        return;
      }

      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        setStepperObj(taskObject?.name as string, setStepper);

        if (taskObject?.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
          finalLoaderSelector && dispatch(setFinalLoaderAction(false));
          releaseNavigation();
          setTimeout(() => {
            navigation.replace(Pages.CONGRATS);
          }, 500);
        }

        dispatch(updateOnboardingProcessStepAction(taskObject?.name as string));
      } else {
        dispatch(updateOnboardingProcessStepAction(task.form.name as string));
      }
    } else if (
      task &&
      [
        'FAB.ONBOARDING.1',
        'FAB.ONBOARDING.3',
        'FAB.ONBOARDING.4',
        'FAB.ONBOARDING.7',
      ].includes(task.businessCode as string) &&
      !task.form
    ) {
      releaseNavigation();

      dispatch(BusinessProcessModule.actions.clearTask());
      setTimeout(() => {
        navigation.navigate(Pages.PROCESS_ERROR, {
          errorType:
            exceptionProcessErrorEnum[
              task.businessCode as ProcessErrorBusinessCode
            ],
        });
      }, 500);
    } else if (task && task.status) {
      if (
        task.status === 'FINISHED' &&
        task?.exitReason &&
        [
          'governorate_blacklist',
          'nid_not_valid',
          'user_already_exist',
          'aml_blacklist',
        ].includes(task?.exitReason as string)
      ) {
        releaseNavigation();

        dispatch(BusinessProcessModule.actions.clearTask());
        setTimeout(() => {
          navigation.navigate(Pages.PROCESS_ERROR, {
            errorType:
              exceptionProcessErrorEnum[
                task?.exitReason as ProcessErrorExitReason
              ],
          });
        }, 500);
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

      if (task.status === 'OPENED' && task?.successScreen) {
        const successScreenMap: Record<SuccessScreenKey, SuccessScreenPages> = {
          enhance_doc: Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN,
          upload_doc: Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS,
          payment_plan: Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN,
        };
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(
            successScreenMap[task?.successScreen as SuccessScreenKey],
          );
        }, 500);
        dispatch(BusinessProcessModule.actions.clearTask());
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
    if (currentOnboardingStep === OnboardingForms.VALIFY_FORM) {
      if (valifySuccessResponse === null && !route?.params?.isDoneScanning) {
        releaseNavigation();
        setTimeout(() => {
          navigation.replace(Pages.SCANNER_SCREEN);
        }, 500);
      }
    }

    if (
      currentOnboardingStep !== OnboardingForms.PAYMENT_PLAN &&
      task?.data?.approved_amount &&
      Number(task?.data?.approved_amount) > 0
    ) {
      setUserData((prev: any) => ({
        ...prev,
        selectPayload: {
          processInstanceId: task?.processInstanceId || '',
          requestAmount: Number(task?.data?.principal_approved_amount),
        },
        school_fees: Number(task?.data?.principal_approved_amount),
        principal_approved_amount: task?.data?.principal_approved_amount,
      }));
    }
  }, [
    currentOnboardingStep,
    valifySuccessResponse,
    route?.params?.isDoneScanning,
  ]);

  useEffect(() => {
    if (currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM) {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    }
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
            actionText={'Edit marital status'}>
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
            actionText={t('Terms & conditions')}>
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
              }, 300);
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
              }, 300);
            }}
            options={
              defaultAcademicYears && defaultAcademicYears.length !== 0
                ? defaultAcademicYears
                : academicYear ?? []
            }
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
    </>
  );

  const children = (
    <KeyboardAvoidingView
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
              ...userData,
            }}
          />
        </TaskLoading>
      </View>
    </KeyboardAvoidingView>
  );

  return (
    <>
      <SafeScreen
        style={[
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
            ? backgrounds.surfaceLime
            : undefined,
          {
            paddingBottom:
              currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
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
        {renderBottomSheets}
      </SafeScreen>
      <ProcessPaymentLoader
        isVisible={finalLoaderSelector}
        title={t('common:processing_infos')}
      />
    </>
  );
};

export default LoanSimulationScreen;
