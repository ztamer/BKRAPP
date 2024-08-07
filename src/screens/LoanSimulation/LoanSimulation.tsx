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
import { AlertModule, LookupModule } from '@/store/localStore';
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

const LoanSimulationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { layout, common } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  const dispatch = useDispatch();
  const { backgrounds, colors } = useTheme();

  const editMartialStatusRef = useRef<BottomSheetModal>(null);
  const editAddressRef = useRef<BottomSheetModal>(null);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );

  const [maritalStatus, setMaritalStatus] = useState(
    task?.data?.form_marital_status as MARITAL_STATUSES | undefined,
  );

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
        navigation.navigate(Pages.USER_INFORMATION_SCREEN);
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
        depth: 0,
      }),
    );
  }, []);

  console.log('task', task?.data);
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
        navigation.navigate(Pages.SCANNER_SCREEN);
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
      academic_year_id: levelDetails.academicYear?.id,
      merchant_branch_id: levelDetails.merchantBranchId,
      ...(maritalStatus !== task?.data?.form_marital_status
        ? { form_updated_marital_status: maritalStatus }
        : {}),
      form_updated_street: '١٣ ش محمود صدقى۔سيدى بشر', //TODO: to be updated with address bottom sheet
      form_updated_governorate: 'الإسكندرية', //TODO: to be updated with address bottom sheet
      form_updated_police_station: 'اول المنتزه', //TODO: to be updated with address bottom sheet
      form_email: task?.data?.form_email || '',
      form_employment_type: task?.data?.form_employment_type || 'S',
      form_first_name: task?.data?.form_first_name || '',
      approved_amount: task?.data?.approved_amount || '',
      plan: task?.data?.plan || false,
      ...(addressData || {}),
    };
  };

  const loanRequestAdditionalData = loanRequestMapper();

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
        additionalData={{
          ...loanRequestAdditionalData,
          ...(addressData || {}),
        }}
        ocrUser={loanRequestAdditionalData}
        onCustomEvent={(type: string) => {
          console.log('type', type);
          if (type === 'editMaritalStatus') {
            editMartialStatusRef?.current?.present();
          } else if (type === 'editAddress') {
            editAddressRef?.current?.present();
          }
        }}
        bgColor={
          currentOnboardingStep === OnboardingForms.LOAN_SIMULATION_FORM
            ? colors.surfaceLime
            : undefined
        }
        submissionData={{
          ...loanRequestAdditionalData,
          ...(addressData || {}),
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
              defaultValue={maritalStatus}
              onChange={newMaritalStatus => {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                setMaritalStatus(newMaritalStatus);
                editMartialStatusRef.current?.close();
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
