import { MARITAL_STATUSES, mapMaritalStatus } from '@/enums/MaritalStatuses';
import { generateRandomString, formatDate } from '@/helpers/utils';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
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
import { useSelector } from 'react-redux';

const useOnbordingDataMapper = (customEvents?: Record<string, any>) => {
  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();
  const [addressData, setAddressData] = useState<Record<string, string> | null>(
    null,
  );
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newRecievedData, setNewReceivedData] = useState<any>();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const calculatorConfigSelecor = useSelector(getCalculatorSelector);
  const OCRData = useSelector(getValifyUserObjectSelector);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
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
    if (calculatorConfigSelecor) {
      setUserData(prev => {
        return {
          ...prev,
          admin_fees: factorMapper?.FEES_PERCENTAGE,
          requested_min_value: factorIntervalMapper?.LA.startValue,
          interest_rate: factorMapper?.TI,
          formula: formulasMapper && formulasMapper['Education Simulator'],
        };
      });
    }
  }, [calculatorConfigSelecor]);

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
    formula: formulasMapper && formulasMapper['Education Simulator'],
    principal_approved_amount: task?.data?.principal_approved_amount,
  };

  const dataValifyMapper = (ocrResponse: ValifyOcrResult) => {
    let userDataObj = {};
    if (!isUserAuthenticated) {
      userDataObj = {
        ...loanRequestMapper,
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
      };
    }
    return userDataObj;
  };

  const handleCustomEvent = (eventName: string, data: Record<string, any>) => {
    data && setNewReceivedData(data);

    if (customEvents?.[eventName]) {
      customEvents[eventName](data);
    } else {
      throw new Error(`No event handler for: ${eventName}`);
    }
  };

  return {
    loanRequestMapper,
    userData,
    setUserData,
    maritalStatus,
    setAddressData,
    setMaritalStatus,
    newRecievedData,
    handleCustomEvent,
  };
};

export default useOnbordingDataMapper;
