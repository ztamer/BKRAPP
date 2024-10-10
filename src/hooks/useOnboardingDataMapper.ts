import { MARITAL_STATUSES, mapMaritalStatus } from '@/enums/MaritalStatuses';
import { generateRandomString, formatDate } from '@/helpers/utils';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { clearUserDataAction } from '@/store/localStore/userIdentityStore/action';
import { getValifyUserObjectSelector } from '@/store/localStore/userIdentityStore/selectors';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { ValifyOcrResult } from '@/types/valify/valifyResponseType';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import moment from 'moment';
import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const useOnboardingDataMapper = (customEvents?: Record<string, any>) => {
  const dispatch = useDispatch();

  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [addressData, setAddressData] = useState<Record<string, string> | null>(
    null,
  );
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newReceivedData, setNewReceivedData] = useState<any>();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const calculatorConfigSelector = useSelector(getCalculatorSelector);
  const OCRData = useSelector(getValifyUserObjectSelector);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const formulasMapper = calculatorConfigSelector?.formulas?.reduce(
    (map: any, formula: any) => ({ ...map, [formula.name]: formula.value }),
    {},
  );

  const factorMapper = calculatorConfigSelector?.factors?.reduce(
    (map: any, factor) =>
      factor.type === FactorType.UniqueValueFactor
        ? { ...map, [factor.name]: factor?.value }
        : map,
    {},
  );

  const factorIntervalMapper = calculatorConfigSelector?.factors?.reduce(
    (map: any, factor: any) => ({ ...map, [factor.name]: factor }),
    {},
  );

  useEffect(() => {
    if (OCRData?.nameValuePairs?.ocrResult?.ocrResult) {
      const { ocrResult } = OCRData.nameValuePairs.ocrResult;
      setMaritalStatus(mapMaritalStatus(ocrResult.maritalStatus));
      setUserData({ ...dataValifyMapper(ocrResult) });
      dispatch(clearUserDataAction());
    }
  }, [OCRData]);

  useEffect(() => {
    if (calculatorConfigSelector) {
      setUserData(prev => ({
        ...prev,
        admin_fees: factorMapper?.FEES_PERCENTAGE,
        requested_min_value: factorIntervalMapper?.LA.startValue,
        interest_rate: factorMapper?.TI,
        formula: formulasMapper?.['Education Simulator'],
      }));
    }
  }, [calculatorConfigSelector]);

  useEffect(() => {
    setUserData(prev => ({
      ...prev,
      form_email: newReceivedData?.data?.form_email,
      requested_amount: newReceivedData?.data?.requested_amount,
      form_employment_type: newReceivedData?.data?.form_employment_type || 'S',
      nbr_dependents: newReceivedData?.data?.nbr_dependents || 0,
      tenor: newReceivedData?.data?.tenor,
      form_updated_marital_status: maritalStatus,
      form_marital_status: maritalStatus,
      ...(addressData || {}),
      ...(newReceivedData?.data?.form_mobile_number
        ? { form_mobile_number: newReceivedData.data.form_mobile_number }
        : {}),
      ...(newReceivedData?.data?.form_password
        ? { form_password: newReceivedData.data.form_password }
        : {}),
    }));
  }, [maritalStatus, addressData, newReceivedData]);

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
    formula: formulasMapper?.['Education Simulator'],
    principal_approved_amount: task?.data?.principal_approved_amount,
    ...(!task?.data?.back ? { back: 'false' } : { back: task.data.back }),
  };

  const dataValifyMapper = (ocrResponse: ValifyOcrResult) => {
    return isUserAuthenticated
      ? {}
      : {
          ...loanRequestMapper,
          form_full_name:
            `${ocrResponse.firstName} ${ocrResponse.fullName}` || '',
          form_first_name: ocrResponse.firstName || '',
          form_last_name: ocrResponse.fullName || '',
          form_street: ocrResponse.street || '',
          showAddressBlock: true,
          form_police_station: ocrResponse.policeStation || '',
          form_governorate: ocrResponse.governorate || '',
          form_address_on_id: `${ocrResponse.street} ${ocrResponse.policeStation} ${ocrResponse.governorate}`,
          form_date_of_birth: moment(ocrResponse.dateOfBirth, [
            'YYYY/MM/DD',
          ]).format('MM/DD/YYYY'),
          form_gender: ocrResponse.gender || '',
          form_age: ocrResponse.age || '',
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
          form_marital_status: maritalStatus,
        };
  };

  const handleCustomEvent = (eventName: string, data: Record<string, any>) => {
    if (data && eventName !== 'triggerTermsAndConditions')
      setNewReceivedData(data);
    if (customEvents?.[eventName]) customEvents[eventName](data);
    else throw new Error(`No event handler for: ${eventName}`);
  };

  return {
    loanRequestMapper,
    userData,
    setUserData,
    maritalStatus,
    setAddressData,
    setMaritalStatus,
    newReceivedData,
    handleCustomEvent,
  };
};

export default useOnboardingDataMapper;
