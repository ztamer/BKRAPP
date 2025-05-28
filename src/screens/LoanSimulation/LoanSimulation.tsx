import { useEffect, useState } from 'react';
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
import { Workflows } from '@/enums/Workflows';
import {
  getFinalLoaderSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { LookupModule } from '@/store/localStore';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { useTranslation } from 'react-i18next';
import { Loader, Spacer, Stepper } from '@/components/molecules';
import TaskLoading from '@/components/template/TaskScreen/TaskLoadingScreen';
import useTimeout from '@/hooks/useTimeout';
import { moderateScale } from '@/helpers/dim';
import useOnboardingDataMapper from '@/hooks/onboarding/useOnboardingDataMapper';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { isIOS } from '@/helpers/utils';
import useCalculatorConfig from '@/hooks/onboarding/useCalculatorConfig';
import MaritalStatusBottomSheet from './BottomSheets/MaritalStatusBottomSheet';
import TermsAndConditionsBottomSheet from './BottomSheets/TermsAndConditionsBottomSheet';
import InterestRateBottomSheet from './BottomSheets/InterestRateBottomSheet';
import EditAddressBottomSheet from './BottomSheets/EditAddressBottomSheet';
import TotalLoanAmountBottomSheet from './BottomSheets/TotalLoanAmountBottomSheet';
import IndicativeInterestRateSheet from './BottomSheets/IndicativeInterestRateBottomSheet';
import GoBackBottomSheet from './BottomSheets/GoBackBottomSheet';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import ApplicantDetailsScreen, {
  ApplicantDetailsInitialValue,
} from './ApplicantDetailsScreen';
import ApplicantDetailsEditMaritalStatus from './BottomSheetsContent/ApplicantDetailsEditMaritalStatus';
import { checkTaskNameToEnableStepper } from '@/helpers/onboarding-utils';
import useOnboarding from '@/hooks/onboarding/useOnboarding';
import { FabTask } from '@/types/schemas/types';
import useOnboardingTaskLogic from '@/hooks/onboarding/useOnboardingTaskLogic';
import useOnboardingStepper from '@/hooks/onboarding/useOnboardingStepper';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

const LoanSimulationScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation([
    'common',
    'loan',
    'merchant',
    'formio',
    'process',
  ]);
  const { layout, backgrounds, colors, gutters } = useTheme();
  const { isUserAuthenticated } = useCurrentUser();
  const { feesPercentage } = useCalculatorConfig();

  const [shouldGoBack, setShouldGoBack] = useState(false);

  const valifySuccessResponse = useSelector(getValifyUserObjectSelector);
  const governorateList = useSelector(
    LookupModule.selectors.governorateListSelector,
  );
  const task: FabTask = useSelector(
    BusinessProcessModule.selectors.taskSelector,
  );

  const finalLoaderSelector = useSelector(getFinalLoaderSelector);

  const {
    loanRequestMapper: loanRequestAdditionalData,
    setLoanRequestMapper,
    maritalStatus,
    newReceivedData,
    setNewReceivedData,
    addressData,
    valifyMaritalStatus,
    setAddressData,
    setValifyMaritalStatus,
    setMaritalStatus,
  } = useOnboardingDataMapper();

  const {
    customEvents,
    constants: {
      shouldSkipUpload,
      shouldDisplayLoader,
      shouldNotGoBackSteps,
      shouldGoBackSteps,
      isValifyStep,
      title,
      shouldChangeBGColor,
      shouldNotAddPaddingBottom,
      shouldDisplayBackIcon,
      shouldDisplayCloseIcon,
      shouldDisplayAdditionalDetailsForm,
      refs: {
        editMartialStatusRef,
        termsAndConditionsRef,
        triggerInterestRate,
        editAddressRef,
        triggerTotalLoanAmountRef,
        triggerIndicativeInterestRateRef,
        triggerGoBackRef,
        martialStatusRef,
        lastEducationLevelBottomSheetRef,
        lastYearSchoolNameBottomSheetRef,
      },
    },

    releaseNavigation,
  } = useOnboarding(setLoanRequestMapper);

  useOnboardingTaskLogic(releaseNavigation, loanRequestAdditionalData);

  const { stepper } = useOnboardingStepper();

  useEffect(() => {
    LottieSplashScreen.hide();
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

  const handleCustomEvent = (eventName: string, data?: Record<string, any>) => {
    if (data && eventName !== 'triggerTermsAndConditions')
      setNewReceivedData(data);
    if (customEvents?.[eventName]) customEvents[eventName](data);
    else throw new Error(`No event handler for: ${eventName}`);
  };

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
