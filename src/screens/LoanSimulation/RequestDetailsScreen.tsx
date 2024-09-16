import { BaseText, BaseButton } from '@/components/atoms';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import { Pages } from '@/enums/Pages';
import { Workflows } from '@/enums/Workflows';
import { formatCurrency } from '@/helpers/utils';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { AppScreenProps } from '@/types/navigation';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useRef } from 'react';
import { Platform, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const RequestDetailsScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_ONBOARDING_REQUEST_DETAILS>) => {
  const { loan } = route.params;
  const dispatch = useDispatch();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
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

  const payload = {
    os_version: Platform.Version,
    os_type: Platform.OS,
    form_school_name: levelDetails?.merchantName,
    form_school_year: levelDetails?.academicYear?.nameEn,
    academic_year_id: levelDetails?.tuitionFees?.id,
    merchant_branch_id: levelDetails?.id,
    form_marital_status: task?.data?.form_marital_status || '',
    form_email: task?.data?.form_email || '',
    form_age: task?.data?.form_age?.toString() || '',
    form_employment_type: task?.data?.form_employment_type || 'S',
    form_first_name: task?.data?.form_first_name || '',
    approved_amount: task?.data?.approved_amount,
    plan: task?.data?.plan || false,
    form_street: task?.data?.form_street || '',
    form_governorate: task?.data?.form_governorate || '',
    form_police_station: task?.data?.form_police_station || '',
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

  const selectPaymentPlan = () => {
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'true',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task.taskId,
        },
        id: task.taskId,
      }),
    );

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  const presentEnhanceBottomSheet = () => {
    enhanceBottomSheetRef.current?.present();
  };

  const openEnhance = () => {
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'false',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task.taskId,
        },
        id: task.taskId,
      }),
    );
    enhanceBottomSheetRef.current?.close();

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  if (!loan) {
    return null;
  }

  return (
    <View>
      {/**card goes here with different statuses*/}

      <BaseText>
        Congratulations, Ali! Your loan request is pre-approved
      </BaseText>
      <BaseButton label={'Select payment plan'} onPress={selectPaymentPlan} />
      <BaseButton
        label={'Enhance loan amount'}
        onPress={presentEnhanceBottomSheet}
      />

      <View>
        <BaseText>Loan details</BaseText>
        <BaseText>90,000 EGP</BaseText>
        <BaseText>
          {formatCurrency(loan.adminFeesAmount as number, true)} EGP
        </BaseText>
        <BaseText>92,564 EGP</BaseText>
        <BaseText>{loan.interestRate}%</BaseText>
        <BaseText>{loan.tenorApplied} months</BaseText>
        <BaseText>{loan.installmentAmount} EGP</BaseText>
      </View>
      <View>
        <BaseText>Request details</BaseText>
      </View>
      <View>
        <BaseText>Supporting documents</BaseText>
      </View>

      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        openEnhance={openEnhance}
      />
    </View>
  );
};

export default RequestDetailsScreen;
