import { useSelector } from 'react-redux';
import useCalculatorConfig from './useCalculatorConfig';
import { LoanRequest } from '@/types/schemas/loan';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { FabTask } from '@/types/schemas/types';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useTranslation } from 'react-i18next';
import { OnboardingForms, OnboardingFormTitles } from '@/enums/Workflows';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { Dispatch, SetStateAction, useRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AppParamList } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const useOnboardingConstants = (
  setLoanRequestMapper: Dispatch<
    SetStateAction<Record<string, any> | undefined>
  >,
) => {
  const route =
    useRoute<RouteProp<AppParamList, Pages.LOAN_SIMULATION_SCREEN>>();
  const { t } = useTranslation([
    'common',
    'loan',
    'merchant',
    'formio',
    'process',
  ]);
  const { factorIntervalMapper } = useCalculatorConfig();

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

  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );
  const task: FabTask = useSelector(
    BusinessProcessModule.selectors.taskSelector,
  );

  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  const customEvents: { [key: string]: (receivedData: any) => void } = {
    editMaritalStatus: () => {
      editMartialStatusRef?.current?.present();
    },
    editAddress: () => {
      editAddressRef?.current?.present();
    },
    triggerInterestRateEvent: () => {
      triggerInterestRate?.current?.present();
    },
    triggerIndicativeInterestRate: () => {
      triggerIndicativeInterestRateRef?.current?.present();
    },
    triggerTotalLoanAmount: () => {
      triggerTotalLoanAmountRef?.current?.present();
    },
    triggerTermsAndConditions: () => {
      termsAndConditionsRef?.current?.present();
    },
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
      !route.params?.isDoneScanning) ||
    (task?.data?.form_name === OnboardingForms.POOR_UPLOAD_DOC &&
      route.params?.isDoneScanning);
  const shouldDisplayAdditionalDetailsForm =
    currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0;
  const isUploadStep =
    currentOnboardingStep === OnboardingForms.POOR_UPLOAD_DOC ||
    currentOnboardingStep ===
      OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS ||
    currentOnboardingStep === OnboardingForms.ENHANCE_LOAN ||
    currentOnboardingStep === OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS;
  const defaultBlockNabigationCondition =
    currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
    currentOnboardingStep !== OnboardingForms.APPLICANT_DETAILS_V0 &&
    currentOnboardingStep !== OnboardingForms.ENHANCE_LOAN &&
    currentOnboardingStep !==
      OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS &&
    currentOnboardingStep !== OnboardingForms.PAYMENT_PLAN;

  return {
    customEvents,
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
    isUploadStep,
    defaultBlockNabigationCondition,
    refs: {
      martialStatusRef,
      termsAndConditionsRef,
      editMartialStatusRef,
      editAddressRef,
      triggerInterestRate,
      lastEducationLevelBottomSheetRef,
      lastYearSchoolNameBottomSheetRef,
      triggerIndicativeInterestRateRef,
      triggerTotalLoanAmountRef,
      triggerGoBackRef,
    },
  };
};

export default useOnboardingConstants;
