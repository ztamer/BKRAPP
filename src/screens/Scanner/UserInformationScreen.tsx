import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { Modals, Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useDispatch, useSelector } from 'react-redux';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import {
  getCurrentStepSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { formatDate, generateRandomString } from '@/helpers/utils';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { uploadDocumentAction } from '@/store/localStore/userIdentityStore/action';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import { mapMaritalStatus, MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { ValifyOcrResult } from '@/types/valify/valifyResponseType';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { ApplicationScreenProps } from '@/types/navigation';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import {
  AlertModule,
  UserIdentityModule,
  LookupModule,
} from '@/store/localStore';
import { useTranslation } from 'react-i18next';
import moment from 'moment-timezone';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import EditMartialStatus from '../LoanSimulation/BottomSheetsContent/EditMaritalStatus';
import EditAddress from '../LoanSimulation/BottomSheetsContent/EditAddress';
import TermsAndConditions from '../LoanSimulation/BottomSheetsContent/TermsAndConditions';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import LoadingScreen from '../LoadingScreen/LoadingScreen';

export const checkTaskNameToEnableStepper = (taskFn: any) => {
  const formObj =
    typeof taskFn?.form === 'string'
      ? JSON.parse(taskFn.form as string)
      : taskFn.form;
  const taskName = formObj?.name;
  switch (taskName) {
    case OnboardingForms.VALIFY_FORM:
      return true;
      break;
    case OnboardingForms.APPLICANT_DETAILS:
      return true;
      break;
    case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
      return true;
      break;
    case OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS:
      return true;
      break;
    case OnboardingForms.CONGRATULATION_SCREEN_MOBILE:
      return false;
      break;
    case OnboardingForms.APPLICANT_DETAILS_V0:
      return true;
      break;
    default:
      return false;
      break;
  }
};

const UserInformationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.USER_INFORMATION_SCREEN>) => {
  const { layout, common, gutters, backgrounds } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();

  const termsAndConditions = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );

  const termsAndConditionsRef = useRef<BottomSheetModal>(null);
  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);

  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [stepper, setStepper] = useState<StepsProp | null>(null);
  const [addressData, setAddressData] = useState(null);
  const [finalLoader, setFinalLoader] = useState(false);
  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [newRecievedData, setNewReceivedData] = useState<any>();

  const OCRData = useSelector(getValifyUserObjectSelector);
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0,
  );
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );

  useEffect(() => {
    let userOCRData;
    if (
      OCRData &&
      OCRData.nameValuePairs.ocrResult &&
      OCRData.nameValuePairs.ocrResult.ocrResult
    ) {
      setMaritalStatus(
        mapMaritalStatus(
          OCRData.nameValuePairs.ocrResult.ocrResult.maritalStatus,
        ),
      );
      userOCRData = dataValifyMapper(
        OCRData?.nameValuePairs?.ocrResult?.ocrResult,
      );
    }
    setUserData({ ...userOCRData });
  }, [OCRData]);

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

  useEffect(() => {
    if (currentOnboardingStep && task?.form) {
      const formObj =
        typeof task.form === 'string'
          ? JSON.parse(task.form as string)
          : task.form;
      setStepperObj(formObj.name as string);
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
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Success,
            message: 'Process Submitted Successfully',
          }),
        );
        dispatch(BusinessProcessModule.actions.clearTask());
        setTimeout(() => {
          navigation.navigate(Pages.HOME_SCREEN);
        }, 500);
      }
      releaseNavigation();
      setTimeout(() => {
        navigation.navigate(Pages.HOME_SCREEN);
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
  }, [task]);

  useEffect(() => {
    dispatch(getCalculatorConfigAction({ name: 'EDUCATION_LOAN' }));
  }, []);

  useEffect(() => {
    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE',
      }),
    );
  }, []);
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

  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const factorMapper = calculatorConfigSelecor?.factors?.reduce?.(
    (map: any, factor: any) => {
      return {
        ...map,
        [factor.name]: factor.value,
      };
    },
    {},
  );

  const factorIntervalMapper = calculatorConfigSelecor?.factors?.reduce?.(
    (map: any, factor: any) => {
      return {
        ...map,
        [factor.name]: factor,
      };
    },
    {},
  );

  const updateAddressData = (values: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setAddressData(values);
    editAddressRef?.current?.close();
  };

  const dataValifyMapper = (ocrResponse: ValifyOcrResult) => {
    let userDataObj = {};
    if (!isUserAuthenticated) {
      userDataObj = {
        form_full_name:
          `${ocrResponse.firstName} ${ocrResponse.fullName}` || '',
        form_first_name: ocrResponse.firstName || '',
        form_last_name: ocrResponse.fullName || '',
        form_street: ocrResponse.street || '',
        showAddressBlock: true,
        form_police_station: ocrResponse.policeStation || '',
        form_governorate: ocrResponse.governorate || '',
        form_address_on_id: `${ocrResponse?.street} ${ocrResponse.policeStation} ${ocrResponse.governorate}`,
        form_date_of_birth: moment(ocrResponse.dateOfBirth, [
          'YYYY/MM/DD',
        ]).format('MM/DD/YYYY'),
        form_gender: ocrResponse.gender || '',
        form_age: ocrResponse.age || '',
        // TODO (MRM) : Remove the random generater in SIT env
        form_national_id: generateRandomString(12) || '',
        form_id_number: generateRandomString(12) || '',
        form_expiration_date: moment(ocrResponse.expiryDate, [
          'YYYY/MM/DD',
        ]).format('MM/DD/YYYY'),
        form_profession: ocrResponse.profession || '',
        form_nationality: 'EGP',
        form_release_date: formatDate(ocrResponse.releaseDate) || new Date(),
        form_nid_fcn: ocrResponse.serialNumber || '',
        form_place_of_birth: ocrResponse.birthGovernorate || '',
        form_religion: ocrResponse.religion || '',
        transactionIdFront: ocrResponse.transactionIdFront || '',
        transactionIdBack: ocrResponse.transactionIdBack || '',
        nbr_dependents: task?.data?.nbr_dependents || 0,
        form_marital_status: maritalStatus ?? MARITAL_STATUSES.SINGLE,
        form_email: task?.data?.form_email || '',
        form_employment_type: task?.data?.form_employment_type || 'S',
        approved_amount: task?.data?.approved_amount,
        principal_approved_amount: task?.data?.principal_approved_amount,
        plan: task?.data?.plan || false,
        // academic_year_id: levelDetails.academicYear?.id,
        school_fees: Number(task?.data?.principal_approved_amount),
        requested_amount: task?.data?.requested_amount,
        academic_year_id: levelDetails?.tuitionFees.id,
        admin_fees: factorMapper?.FEES_PERCENTAGE,
        interest_rate: factorMapper?.TI,
        requested_min_value: factorIntervalMapper?.LA.startValue,
        processInstanceId: task?.processInstanceId || '',
        ...(maritalStatus
          ? { form_updated_marital_status: maritalStatus }
          : {}),
        ...(addressData || {}),
        selectPayload: {
          processInstanceId: task?.processInstanceId || '',
          requestAmount: Number(task?.data?.school_fees),
        },
      };
    }
    return userDataObj;
  };

  const children = (
    <View
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }>
      <View style={[gutters.paddingHorizontal_15, gutters.marginTop_20]}>
        {stepper && task && checkTaskNameToEnableStepper(task) && (
          <Stepper steps={stepper} />
        )}
        <TaskLoading fallback={<LoadingScreen />}>
          <TaskScreen
            taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
            task={task}
            change={event => {
              if (task.name === OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS) {
                dispatch(
                  uploadDocumentAction({
                    file: event?.data?.data.propertyContract
                      .form_documentation_number,
                  }),
                );
              }
              if (task.name === OnboardingForms.APPLICANT_DETAILS) {
                setUserData(null);
              }
            }}
            onCustomEvent={(type: string, receivedData: any) => {
              receivedData && setNewReceivedData(receivedData);
              if (type === 'editMaritalStatus') {
                editMartialStatusRef?.current?.present();
              } else if (type === 'editAddress') {
                editAddressRef?.current?.present();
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
              } else if (type === 'triggerTermsAndConditions') {
                termsAndConditionsRef?.current?.present();
              }
            }}
            ocrUser={{ ...userData }}
            setFinalLoader={setFinalLoader}
            submissionData={{
              ...(newRecievedData?.data || {}),
              ...userData,
            }}
          />
        </TaskLoading>
      </View>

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
      <ProcessPaymentLoader
        isVisible={finalLoader}
        title={t('common:processing_infos')}
      />
    </View>
  );

  return (
    <SafeScreen
      title={'Loan request'}
      isDisplayingBottomSheet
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
                      ...userData,
                      ...(newRecievedData?.data || {}),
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
      style={
        currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
          ? backgrounds.surfaceLime
          : undefined
      }>
      {children}
    </SafeScreen>
  );
};

export default UserInformationScreen;
