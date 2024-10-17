import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { formatDate, generateRandomString } from '@/helpers/utils';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { clearUserDataAction } from '@/store/localStore/userIdentityStore/action';
import { getValifyUserObjectSelector } from '@/store/localStore/userIdentityStore/selectors';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import moment from 'moment';
import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import useCalculatorConfig from './useCalculatorConfig';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';

const useOnboardingDataMapper = (customEvents?: Record<string, any>) => {
  const dispatch = useDispatch();

  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();

  const [addressData, setAddressData] = useState<Record<string, string> | null>(
    null,
  );
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newReceivedData, setNewReceivedData] = useState<any>();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const { factorIntervalMapper, factorMapper, formulasMapper } =
    useCalculatorConfig();

  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const OCRData = useSelector(getValifyUserObjectSelector);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const loanRequestMapper = {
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
    school_fees: Math.min(
      Number(task?.data?.principal_approved_amount),
      Number(factorIntervalMapper?.MAX_AMT.value),
    ),
    requested_amount: task?.data?.requested_amount,
    processInstanceId: task?.processInstanceId || '',
    selectPayload: {
      processInstanceId: task?.processInstanceId || '',
      requestAmount:
        task?.data?.school_fees && task?.data?.school_fees !== 'null'
          ? Math.min(
              Number(task?.data?.school_fees),
              Number(factorIntervalMapper?.MAX_AMT.value),
            )
          : Math.min(
              Number(task?.data?.principal_approved_amount),
              Number(factorIntervalMapper?.MAX_AMT.value),
            ),
    },
    admin_fees: factorMapper?.FEES_PERCENTAGE,
    requested_min_value: Number(factorIntervalMapper?.MIN_AMT.value),
    requested_max_value: Number(factorIntervalMapper?.MAX_AMT.value),
    interest_rate: factorMapper?.TI,
    formula: formulasMapper?.['Education Simulator'],
    principal_approved_amount: task?.data?.principal_approved_amount,
    ...(!task?.data?.back ? { back: 'false' } : { back: task.data.back }),
  };

  useEffect(() => {
    if (OCRData?.nameValuePairs?.ocrResult?.ocrResult) {
      const { ocrResult } = OCRData.nameValuePairs.ocrResult;
      const dataValifyMapper = isUserAuthenticated
        ? {}
        : {
            ...loanRequestMapper,
            form_full_name:
              `${ocrResult.firstName} ${ocrResult.fullName}` || '',
            form_first_name: ocrResult.firstName || '',
            form_last_name: ocrResult.fullName || '',
            form_street: ocrResult.street || '',
            showAddressBlock: true,
            form_police_station: ocrResult.policeStation || '',
            form_governorate: ocrResult.governorate || '',
            form_address_on_id: `${ocrResult.street} ${ocrResult.policeStation} ${ocrResult.governorate}`,
            form_date_of_birth: moment(ocrResult.dateOfBirth, [
              'YYYY/MM/DD',
            ]).format('MM/DD/YYYY'),
            form_gender: ocrResult.gender || '',
            form_age: ocrResult.age || '',
            form_national_id: generateRandomString(14) || '',
            form_id_number: generateRandomString(14) || '',
            form_expiration_date: moment(ocrResult.expiryDate, [
              'YYYY/MM/DD',
            ]).format('MM/DD/YYYY'),
            form_profession: ocrResult.profession || '',
            form_nationality: 'EGP',
            form_release_date: formatDate(ocrResult.releaseDate) || new Date(),
            form_nid_fcn: ocrResult.serialNumber || '',
            form_place_of_birth: ocrResult.birthGovernorate || '',
            form_religion: ocrResult.religion || '',
            transactionIdFront: ocrResult.transactionIdFront || '',
            transactionIdBack: ocrResult.transactionIdBack || '',
            nbr_dependents: task?.data?.nbr_dependents || 0,
            form_marital_status: task?.data?.form_marital_status || '',
          };
      setUserData({ ...dataValifyMapper });
      dispatch(clearUserDataAction());
    }
  }, [OCRData, isUserAuthenticated, task, loanRequestMapper]);

  useEffect(() => {
    setUserData(prev => ({
      ...prev,
      admin_fees: factorMapper?.FEES_PERCENTAGE,
      requested_min_value: Number(factorIntervalMapper?.MIN_AMT.value),
      requested_max_value: Number(factorIntervalMapper?.MAX_AMT.value),
      school_fees: Math.min(
        Number(task?.data?.principal_approved_amount),
        Number(factorIntervalMapper?.MAX_AMT.value),
      ),
      selectPayload: {
        processInstanceId: task?.processInstanceId || '',
        requestAmount:
          task?.data?.school_fees && task?.data?.school_fees !== 'null'
            ? Math.min(
                Number(task?.data?.school_fees),
                Number(factorIntervalMapper?.MAX_AMT.value),
              )
            : Math.min(
                Number(task?.data?.principal_approved_amount),
                Number(factorIntervalMapper?.MAX_AMT.value),
              ),
      },
      interest_rate: factorMapper?.TI,
      formula: formulasMapper?.['Education Simulator'],
    }));
  }, [
    factorIntervalMapper?.MIN_AMT.value,
    factorIntervalMapper?.MAX_AMT.value,
  ]);

  useEffect(() => {
    setUserData(prev => ({
      ...prev,
      form_email: newReceivedData?.data?.form_email,
      requested_amount: newReceivedData?.data?.requested_amount,
      form_employment_type: newReceivedData?.data?.form_employment_type || 'S',
      nbr_dependents:
        newReceivedData?.data?.nbr_dependents ||
        Number(task?.data?.nbr_dependents ?? 0),
      tenor: newReceivedData?.data?.tenor,
      form_marital_status: task?.data?.form_marital_status || '',
      ...(maritalStatus !== task?.data?.form_marital_status
        ? { form_updated_marital_status: maritalStatus }
        : {}),
      ...(addressData || {}),
      ...(newReceivedData?.data?.form_mobile_number
        ? { form_mobile_number: newReceivedData.data.form_mobile_number }
        : {}),
      ...(newReceivedData?.data?.form_password
        ? { form_password: newReceivedData.data.form_password }
        : {}),
    }));
  }, [
    maritalStatus,
    addressData,
    newReceivedData,
    task?.data?.form_marital_status,
  ]);

  const handleCustomEvent = (eventName: string, data: Record<string, any>) => {
    if (data && eventName !== 'triggerTermsAndConditions')
      setNewReceivedData(data);
    if (customEvents?.[eventName]) customEvents[eventName](data);
    else throw new Error(`No event handler for: ${eventName}`);
  };

  return {
    loanRequestMapper,
    userData,
    maritalStatus,
    newReceivedData,
    setUserData,
    setAddressData,
    setMaritalStatus,
    handleCustomEvent,
  };
};

export default useOnboardingDataMapper;
