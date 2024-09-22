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
} from '@/enums/Workflows';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { updateOnboardingProcessStepAction } from '@/store/localStore/userIdentityStore/action';
import {
  AlertModule,
  LookupModule,
  UserIdentityModule,
} from '@/store/localStore';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { useTranslation } from 'react-i18next';
import ScanConfirm from '@/components/organism/ScanConfirm/ScanConfirm';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { Loader, Spacer, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { checkTaskNameToEnableStepper } from '../Scanner/UserInformationScreen';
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
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';

//TODO: move to constants
export const stepperMappings: {
  [key: string]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) => void;
} = {
  [OnboardingForms.VALIFY_FORM]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'current' },
      { label: 'Personal info', status: 'future' },
      { label: 'Applicant info', status: 'future' },
    ]),
  [OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'current' },
      { label: 'Applicant info', status: 'future' },
    ]),
  [OnboardingForms.APPLICANT_DETAILS_V0]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'done' },
      { label: 'Applicant info', status: 'current' },
    ]),
  [OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS]: (
    setStepper: Dispatch<SetStateAction<StepsProp | null>>,
  ) =>
    setStepper([
      { label: 'National ID', status: 'done' },
      { label: 'Personal info', status: 'done' },
      { label: 'Applicant info', status: 'done' },
    ]),
};
//TODO: move to constants
export const defaultStepper = (
  setStepper: Dispatch<SetStateAction<StepsProp | null>>,
) =>
  setStepper([
    { label: 'National ID', status: 'done' },
    { label: 'Personal info', status: 'current' },
    { label: 'Applicant info', status: 'future' },
  ]);

const LoanSimulationScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation();
  const { layout, common, backgrounds, colors } = useTheme();

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const triggerInterestRate = useRef<BottomSheetModal>(null);
  const scanConfirmRef = useRef<BottomSheetModal>(null);

  const [title, setTitle] = useState<string>('Loan calculator');
  const [finalLoader, setFinalLoader] = useState(false);
  const [stepper, setStepper] = useState<StepsProp | null>(null);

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
  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0,
  );

  const customEvents: { [key: string]: (receivedData: any) => void } = {
    applyLoan: () => scanConfirmRef?.current?.present(),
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
  };

  const {
    loanRequestMapper: loanRequestAdditionalData,
    userData,
    setUserData,
    maritalStatus,
    setAddressData,
    setMaritalStatus,
    newRecievedData,
    handleCustomEvent,
  } = useOnboardingDataMapper(customEvents);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);

  useEffect(() => {
    finalLoader && setFinalLoader(false);
  }, [continueError]);

  useEffect(() => {
    if (task && task.form) {
      if (typeof task.form === 'string') {
        const taskObject = JSON.parse(task.form as string);
        setStepperObj(taskObject.name as string, setStepper);
        if (taskObject.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
          finalLoader && setFinalLoader(false);
          releaseNavigation();
          setTimeout(() => {
            navigation.navigate(Pages.CONGRATS);
          }, 500);
        }
        dispatch(updateOnboardingProcessStepAction(taskObject.name as string));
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
        setTimeout(() => {
          navigation.navigate(Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS);
        }, 500);
        dispatch(BusinessProcessModule.actions.clearTask());
      }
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
      }, 500);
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
      : undefined;

  const renderBottomSheets = (
    <>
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
              onChange={updateMaritalStatus}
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
        snapPoints={['60%']}>
        <BottomSheetView
          style={{
            paddingHorizontal: moderateScale(20),
            paddingVertical: moderateScale(10),
          }}>
          <View
            style={{
              height: '100%',
              width: '100%',
              paddingVertical: moderateScale(20),
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
                For a faster process
              </BaseText>
              <CloseIcon
                height={moderateScale(20)}
                width={moderateScale(20)}
                onPress={() => {
                  scanConfirmRef.current?.close();
                }}
              />
            </View>
            <Spacer height={moderateScale(10)} />
            <ScanConfirm
              onPress={() => {
                scanConfirmRef.current?.close();
                setTimeout(() => {
                  dispatch(
                    BusinessProcessModule.actions.startProcessAction({
                      processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
                      request: {
                        additionalData: {
                          ...(newRecievedData?.data ?? {}),
                        },
                      },
                    }),
                  );
                }, 300);
              }}
            />
          </View>
        </BottomSheetView>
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
      }}>
      {stepper && task && checkTaskNameToEnableStepper(task) && (
        <Stepper steps={stepper} />
      )}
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
          setFinalLoader={setFinalLoader}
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

      {renderBottomSheets}

      <ProcessPaymentLoader
        isVisible={finalLoader}
        title={t('common:processing_infos')}
      />
    </View>
  );

  return (
    <SafeScreen
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }
      title={title}
      displayBackIcon={
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0 ||
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
      }
      customBackAction={customBackAction}
      isDisplayingBottomSheet>
      {children}
    </SafeScreen>
  );
};

export default LoanSimulationScreen;
