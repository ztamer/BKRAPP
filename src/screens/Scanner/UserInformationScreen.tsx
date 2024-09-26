import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { Modals, Pages } from '@/enums/Pages';
import {
  defaultStepper,
  OnboardingForms,
  stepperMappings,
  Workflows,
} from '@/enums/Workflows';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import {
  getCurrentStepSelector,
  getFinalLoaderSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { Loader, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import {
  setFinalLoaderAction,
  uploadDocumentAction,
} from '@/store/localStore/userIdentityStore/action';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { AppScreenProps } from '@/types/navigation';
import {
  AlertModule,
  UserIdentityModule,
  LookupModule,
} from '@/store/localStore';
import { useTranslation } from 'react-i18next';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import EditMartialStatus from '../LoanSimulation/BottomSheetsContent/EditMaritalStatus';
import EditAddress from '../LoanSimulation/BottomSheetsContent/EditAddress';
import TermsAndConditions from '../LoanSimulation/BottomSheetsContent/TermsAndConditions';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import useOnboardingDataMapper from '@/hooks/useOnboardingDataMapper';
import { Dim, moderateScale } from '@/helpers/dim';
import {
  hideLoaderAction,
  showLoaderAction,
} from '@/store/localStore/globalLoader/action';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';

export const checkTaskNameToEnableStepper = (taskFn: any) => {
  const formObj =
    typeof taskFn?.form === 'string'
      ? JSON.parse(taskFn.form as string)
      : taskFn.form;
  const taskName = formObj?.name;
  switch (taskName) {
    case OnboardingForms.VALIFY_FORM:
    case OnboardingForms.APPLICANT_DETAILS:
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

const UserInformationScreen = ({
  navigation,
}: AppScreenProps<Pages.USER_INFORMATION_SCREEN>) => {
  const { layout, common, backgrounds } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);

  const [stepper, setStepper] = useState<StepsProp | null>(null);

  const finalLoaderSelector = useSelector(getFinalLoaderSelector);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const continueError = useSelector(
    BusinessProcessModule.selectors.continueProcessErrorSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  const continueProcessLoader = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const taskProccessLoader = useSelector(
    BusinessProcessModule.selectors.loadingSelector,
  );
  const startTaskProccessLoader = useSelector(
    BusinessProcessModule.selectors.startProcessLoadingSelector,
  );

  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0 &&
      currentOnboardingStep !== OnboardingForms.ENHANCE_LOAN,
  );
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );

  useEffect(() => {
    if (
      continueProcessLoader ||
      taskProccessLoader ||
      startTaskProccessLoader
    ) {
      dispatch(showLoaderAction());
    } else {
      dispatch(hideLoaderAction());
    }
  }, [continueProcessLoader, taskProccessLoader, startTaskProccessLoader]);

  const customEvents: { [key: string]: (receivedData: any) => void } = {
    editMaritalStatus: () => editMartialStatusRef?.current?.present(),
    editAddress: () => editAddressRef?.current?.present(),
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
    userData,
    setUserData,
    maritalStatus,
    setAddressData,
    setMaritalStatus,
    newReceivedData,
    handleCustomEvent,
  } = useOnboardingDataMapper(customEvents);

  useEffect(() => {
    finalLoaderSelector && dispatch(setFinalLoaderAction(false));
  }, [continueError]);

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
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
  }, [navigation, currentOnboardingStep]);

  useEffect(() => {
    if (currentOnboardingStep && task?.form) {
      const formObj =
        typeof task.form === 'string'
          ? JSON.parse(task.form as string)
          : task.form;
      setStepperObj(formObj.name as string, setStepper);
      if (formObj.name === OnboardingForms.CONGRATULATION_SCREEN_MOBILE) {
        finalLoaderSelector && dispatch(setFinalLoaderAction(false));
        releaseNavigation();
        setTimeout(() => {
          navigation.navigate(Pages.CONGRATS);
        }, 500);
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
      }
      if (task.status === 'OPENED') {
        releaseNavigation();
        dispatch(BusinessProcessModule.actions.clearTask());
        setTimeout(() => {
          navigation.navigate(Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS);
        }, 500);
      }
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
  }, [task]);

  useEffect(() => {
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN'));
  }, []);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);

  const setStepperObj = (
    taskName: string,
    stepperSetter: Dispatch<SetStateAction<StepsProp | null>>,
  ) => {
    const updateStepper = stepperMappings[taskName] || defaultStepper;
    updateStepper(stepperSetter);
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
    </>
  );

  const children = (
    <View
      style={
        (currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined,
        {
          height:
            currentOnboardingStep === OnboardingForms.ENHANCE_LOAN ||
            currentOnboardingStep === OnboardingForms.REGISTRATION_FORM
              ? Dim.getFullHeight() - moderateScale(70)
              : Dim.getFullHeight() - moderateScale(120),
          paddingHorizontal: moderateScale(10),
        })
      }>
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
          change={event => {
            if (task?.name === OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS) {
              dispatch(
                uploadDocumentAction({
                  file: event?.data?.data.propertyContract
                    .form_documentation_number,
                }),
              );
            }
            if (task?.name === OnboardingForms.APPLICANT_DETAILS) {
              setUserData(null);
            }
          }}
          onCustomEvent={handleCustomEvent}
          ocrUser={{ ...userData }}
          submissionData={{
            ...(newReceivedData?.data || {}),
            ...userData,
          }}
        />
      </TaskLoading>

      {renderBottomSheets}

      <ProcessPaymentLoader
        isVisible={finalLoaderSelector}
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
      title={'Loan request'}
      isDisplayingBottomSheet
      displayBackIcon={
        currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0 ||
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
      }
      customBackAction={customBackAction}>
      {children}
    </SafeScreen>
  );
};

export default UserInformationScreen;
