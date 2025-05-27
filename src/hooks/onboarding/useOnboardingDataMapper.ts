import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Platform } from 'react-native';
import { mapMaritalStatus, MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { formatDate, generateRandomString } from '@/helpers/utils';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { clearUserDataAction } from '@/store/localStore/userIdentityStore/action';
import {
  getCurrentStepSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import useCalculatorConfig from './useCalculatorConfig';
import * as env from '../../../env.json';
import { useCurrentUser } from '../useCurrentUser';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { OnboardingForms, Workflows } from '@/enums/Workflows';

const useOnboardingDataMapper = () => {
  const dispatch = useDispatch();
  const { isUserAuthenticated } = useCurrentUser();

  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [valifyMaritalStatus, setValifyMaritalStatus] = useState<string>();
  const [addressData, setAddressData] = useState<{
    form_updated_governorate?: string | undefined;
    form_updated_police_station?: string | undefined;
    form_updated_street?: string | undefined;
    form_address_on_id: string;
  } | null>(null);
  const [newReceivedData, setNewReceivedData] = useState<
    Record<string, any> | undefined
  >();
  const [loanRequestMapper, setLoanRequestMapper] =
    useState<Record<string, any>>();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const { factorIntervalMapper, factorMapper, formulasMapper } =
    useCalculatorConfig();
  const levelDetails = useSelector(getSelectedMerchantSelector);
  const OCRData = useSelector(getValifyUserObjectSelector);
  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  useEffect(() => {
    setLoanRequestMapper({
      os_version: Platform.Version,
      os_type: Platform.OS,
      form_school_name: levelDetails?.merchantName,
      form_school_year: levelDetails?.academicYear?.nameEn,
      academic_year_id: levelDetails?.tuitionFees?.id,
      merchant_branch_id: levelDetails?.id,
      form_marital_status:
        currentOnboardingStep === OnboardingForms.VALIFY_FORM
          ? valifyMaritalStatus
          : task?.data?.form_marital_status || '',
      form_updated_marital_status:
        task?.data?.form_updated_marital_status || '',
      form_email:
        newReceivedData?.data?.form_email || task?.data?.form_email || '',
      ...(task?.data?.form_age
        ? { form_age: task?.data?.form_age?.toString() }
        : {}),
      form_employment_type:
        newReceivedData?.data?.form_employment_type ||
        task?.data?.form_employment_type ||
        'S',
      ...(task?.data?.form_first_name
        ? { form_first_name: task?.data?.form_first_name }
        : {}),
      approved_amount: task?.data?.approved_amount,
      ...(task?.data?.form_street
        ? {
            form_street: task?.data?.form_street,
          }
        : {}),
      ...(task?.data?.form_governorate
        ? { form_governorate: task?.data?.form_governorate }
        : {}),
      ...(task?.data?.form_police_station
        ? { form_police_station: task?.data?.form_police_station }
        : {}),
      ...(addressData || {}),
      school_fees: Math.min(
        Number(
          newReceivedData?.data?.school_fees ??
            task?.data?.principal_approved_amount,
        ),
        Number(factorIntervalMapper?.MAX_AMT?.value),
      ),
      requested_amount:
        newReceivedData?.data?.requested_amount || task?.data?.requested_amount,
      processInstanceId: task?.processInstanceId || '',
      selectPayload: {
        processInstanceId: task?.processInstanceId || '',
        requestAmount: newReceivedData?.data?.school_fees
          ? Math.min(
              Number(newReceivedData.data.school_fees),
              Number(factorIntervalMapper?.MAX_AMT?.value),
            )
          : Math.min(
              Number(task?.data?.principal_approved_amount),
              Number(factorIntervalMapper?.MAX_AMT?.value),
            ),
      },
      admin_fees: task?.data?.admin_fees || factorMapper?.FEES_PERCENTAGE,
      requested_min_value: Number(factorIntervalMapper?.MIN_AMT?.value),
      requested_max_value: Number(factorIntervalMapper?.MAX_AMT?.value),
      interest_rate: task?.data?.interest_rate || factorMapper?.TI,
      formula: formulasMapper?.['Education Simulator'],
      principal_approved_amount: task?.data?.principal_approved_amount,
      back: task?.data?.back || 'false',
      isDelinquent:
        task?.data?.is_delinquent === 'false'
          ? false
          : task?.data?.is_delinquent,
      hasUpdatedAddress:
        !!task?.data?.form_updated_street ||
        !!task?.data?.form_updated_governorate ||
        !!task?.data?.form_updated_police_station,
      nbr_dependents: task?.data?.nbr_dependents || 0,

      form_first_name_en: task?.data?.form_first_name_en || '',
      form_last_name_en: task?.data?.form_first_name_en || '',
      form_full_name_en: task?.data?.form_first_name_en || '',
    });
  }, [
    levelDetails,
    task,
    newReceivedData,
    addressData,
    factorIntervalMapper?.MIN_AMT?.value,
    factorIntervalMapper?.MAX_AMT?.value,
    formulasMapper?.['Education Simulator'],
    valifyMaritalStatus,
    currentOnboardingStep,
  ]);

  useEffect(() => {
    if (OCRData?.nameValuePairs?.ocrResult?.ocrResult && !isUserAuthenticated) {
      const { ocrResult } = OCRData.nameValuePairs.ocrResult;

      const updatedLoanRequestMapper = {
        form_full_name: `${ocrResult.firstName} ${ocrResult.fullName}` || '',
        form_first_name: ocrResult.firstName || '',
        form_last_name: ocrResult.fullName || '',
        form_street: ocrResult.street || '',
        showAddressBlock: true,
        form_police_station: ocrResult.policeStation || '',
        form_governorate: ocrResult.governorate || '',
        form_date_of_birth: formatDateWithLocale(
          ocrResult.dateOfBirth,
          false,
          'MM/DD/YYYY',
        ),
        form_gender: ocrResult.gender || '',
        form_age: ocrResult.age || '',
        form_national_id: env.RANDOM_NID
          ? generateRandomString(14)
          : ocrResult.frontNid,
        form_id_number: env.RANDOM_NID
          ? generateRandomString(14)
          : ocrResult.backNid,
        form_expiration_date: formatDateWithLocale(
          ocrResult.expiryDate,
          false,
          'MM/DD/YYYY',
        ),
        form_profession: ocrResult.profession || '',
        form_nationality: 'EGP',
        form_release_date: formatDate(ocrResult.releaseDate),
        form_nid_fcn: ocrResult.serialNumber || '',
        form_place_of_birth: ocrResult.birthGovernorate || '',
        form_religion: ocrResult.religion || '',
        transactionIdFront: ocrResult.transactionIdFront || '',
        transactionIdBack: ocrResult.transactionIdBack || '',
        nbr_dependents: task?.data?.nbr_dependents || 0,
        form_marital_status:
          ocrResult.maritalStatus || task?.data?.form_marital_status || '',
        valify_marital_status:
          ocrResult.maritalStatus || task?.data?.form_marital_status || '',
      };

      if (
        (updatedLoanRequestMapper.form_marital_status ||
          updatedLoanRequestMapper?.form_marital_status === '') &&
        !Object.values(MARITAL_STATUSES).includes(
          updatedLoanRequestMapper.form_marital_status as MARITAL_STATUSES,
        )
      ) {
        updatedLoanRequestMapper['form_marital_status'] = mapMaritalStatus(
          updatedLoanRequestMapper.form_marital_status as string,
        );
      }

      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {
              ...loanRequestMapper,
              ...updatedLoanRequestMapper,
            },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId: task && task?.taskId,
          },
          id: task && task?.taskId,
        }),
      );

      setLoanRequestMapper(prev => ({
        ...prev,
        ...updatedLoanRequestMapper,
      }));

      dispatch(clearUserDataAction());
    }
  }, [OCRData, isUserAuthenticated]);

  useEffect(() => {
    setLoanRequestMapper(prev => ({
      ...prev,
      admin_fees: factorMapper?.FEES_PERCENTAGE,
      requested_min_value: Number(factorIntervalMapper?.MIN_AMT?.value),
      requested_max_value: Number(factorIntervalMapper?.MAX_AMT?.value),
      school_fees: Math.min(
        Number(
          newReceivedData?.data?.school_fees ??
            task?.data?.principal_approved_amount,
        ),
        Number(factorIntervalMapper?.MAX_AMT?.value),
      ),
      selectPayload: {
        processInstanceId: task?.processInstanceId || '',
        requestAmount:
          task?.data?.school_fees && task?.data?.school_fees !== 'null'
            ? Math.min(
                Number(task?.data?.school_fees),
                Number(factorIntervalMapper?.MAX_AMT?.value),
              )
            : Math.min(
                Number(task?.data?.principal_approved_amount),
                Number(factorIntervalMapper?.MAX_AMT?.value),
              ),
      },
      interest_rate: factorMapper?.TI,
      formula: formulasMapper?.['Education Simulator'],
    }));
  }, [
    factorIntervalMapper?.MIN_AMT?.value,
    factorIntervalMapper?.MAX_AMT?.value,
  ]);

  useEffect(() => {
    setLoanRequestMapper(prev => ({
      ...prev,
      requested_amount: newReceivedData?.data?.requested_amount,
      tenor: newReceivedData?.data?.tenor,
      form_email: newReceivedData?.data?.form_email,
      ...(newReceivedData?.data?.form_employment_type
        ? {
            form_employment_type: newReceivedData?.data?.form_employment_type,
          }
        : {}),
      nbr_dependents:
        newReceivedData?.data?.nbr_dependents ||
        Number(task?.data?.nbr_dependents ?? 0),
      form_updated_marital_status: maritalStatus,
      ...(addressData || {}),
      ...(newReceivedData?.data?.form_mobile_number
        ? { form_mobile_number: newReceivedData.data.form_mobile_number }
        : {}),
      ...(newReceivedData?.data?.form_password
        ? { form_password: newReceivedData.data.form_password }
        : {}),
      ...(newReceivedData?.mother_name
        ? { mother_name: newReceivedData.mother_name }
        : {}),
    }));
  }, [
    maritalStatus,
    addressData,
    newReceivedData,
    task?.data?.form_marital_status,
    task?.data?.nbr_dependents,
  ]);

  return {
    loanRequestMapper,
    setLoanRequestMapper,
    newReceivedData,
    setNewReceivedData,
    maritalStatus,
    setMaritalStatus,
    valifyMaritalStatus,
    setValifyMaritalStatus,
    addressData,
    setAddressData,
  };
};

export default useOnboardingDataMapper;
