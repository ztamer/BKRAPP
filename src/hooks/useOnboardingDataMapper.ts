import { MARITAL_STATUSES, mapMaritalStatus } from '@/enums/MaritalStatuses';
import { generateRandomString, formatDate } from '@/helpers/utils';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { clearUserDataAction } from '@/store/localStore/userIdentityStore/action';
import {
  getCurrentStepSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import {
  MerchantBranchAcademicYear,
  MerchantBranchAcademicYearDto,
} from '@/types/schemas/merchant';
import { ValifyOcrResult } from '@/types/valify/valifyResponseType';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import moment from 'moment';
import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as env from '../../env.json';
import {
  DefaultAcademicYears,
  MerchantBranch,
  MerchantBranchResponse,
} from '@/types/schemas/applicantDetailsTypes';
import { OnboardingForms } from '@/enums/Workflows';
import globalApplicationContext from '@/store/globalApplicationContext';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import {
  AccountStatus,
  MerchantListPayload,
  MerchantListQueryParams,
} from '@/store/localStore/merchantStore/types';

const NEW_TO_SCHOOL = 'New to school';
const OTHERS = 'Other school';

const merchantServices = new MerchantServices(globalApplicationContext);

const useOnboardingDataMapper = (customEvents?: Record<string, any>) => {
  const dispatch = useDispatch();

  const [maritalStatus, setMaritalStatus] = useState<MARITAL_STATUSES>();

  //Applicant details school and grade selection states:
  const [lastMerchantBranchId, setLastMerchantBranchId] = useState<string>('');
  const [lastMerchantBranchName, setLastMerchantBranchName] =
    useState<string>('');
  const [lastAcademicYearId, setLastAcademicYearId] = useState<number>();
  const [academicYear, setAcademicYear] = useState<any>([]);
  const [schoolsList, setSchoolsList] = useState<any>([]);
  const [isNew, setIsNew] = useState(false);
  const [defaultAcademicYears, setDefaultAcademicYears] = useState<any>([]);
  const [selectedMerchantName, setSelectedMerchantName] = useState<any>('');
  const [selectedGrade, setSelectedGrade] = useState<any>('');

  const [addressData, setAddressData] = useState<Record<string, string> | null>(
    null,
  );
  const [userData, setUserData] = useState<Record<string, any> | null>(null);
  const [newReceivedData, setNewReceivedData] = useState<any>();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const currentOnBoardingStep = useSelector(getCurrentStepSelector);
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
    let finalDependent: Record<string, any> = {};
    if (currentOnBoardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
      finalDependent = {
        form_dependent_isNew: isNew,
      };

      if (!isNew) {
        if (lastMerchantBranchId === OTHERS) {
          finalDependent.form_dependent_dependent_last_year_school_name =
            'others';
        } else if (lastMerchantBranchId) {
          finalDependent.form_dependent_dependent_last_year_school_name =
            undefined;
          finalDependent.form_dependent_lastMerchantBranchId =
            lastMerchantBranchId.toString();
          finalDependent.form_dependent_selectedGrade = selectedGrade;
        }
        if (lastAcademicYearId) {
          finalDependent.form_dependent_form_last_educational_level =
            lastAcademicYearId.toString();
        }
        finalDependent.form_dependent_currentAcademicYearId =
          task?.data?.academic_year_id;
      }
      if (lastMerchantBranchName) {
        finalDependent.form_dependent_lastMerchantBranchName =
          lastMerchantBranchName;
      }

      finalDependent.form_dependent_dependent_first_name =
        newReceivedData?.form_dependents?.[0]?.dependent_first_name;
      finalDependent.form_dependent_dependent_last_name =
        newReceivedData?.form_dependents?.[0]?.dependent_last_name;
      finalDependent.form_dependent_studentId =
        newReceivedData?.form_dependents?.[0]?.studentId;
    }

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
      ...finalDependent,
    }));
  }, [
    maritalStatus,
    addressData,
    newReceivedData,
    lastAcademicYearId,
    lastMerchantBranchId,
    lastMerchantBranchName,
    isNew,
  ]);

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
      requestAmount:
        task?.data?.school_fees && task?.data?.school_fees !== 'null'
          ? Number(task?.data?.school_fees)
          : Number(task?.data?.principal_approved_amount),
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

  const handleLastYearSchoolSelection = async (value: string) => {
    setLastMerchantBranchId(value);
    //reset last educ lvl when changing last year school name
    setSelectedGrade('');
    setLastAcademicYearId(undefined);

    setLastMerchantBranchName(
      // eslint-disable-next-line no-nested-ternary
      value === OTHERS
        ? OTHERS
        : value === NEW_TO_SCHOOL
        ? NEW_TO_SCHOOL
        : (schoolsList?.find(
            (school: MerchantBranch) => school.id === Number(value),
          )?.branchNameEn as string),
    );
    setIsNew(value === NEW_TO_SCHOOL);
    const selectedSchool: any =
      // eslint-disable-next-line no-nested-ternary
      value === OTHERS
        ? OTHERS
        : value === NEW_TO_SCHOOL
        ? NEW_TO_SCHOOL
        : schoolsList?.filter((item: any) => item?.id === Number(value));

    if (selectedSchool === OTHERS) {
      const defaultAcademicYearsList = await fetchDefaultAcademicYears();
      if (defaultAcademicYearsList) {
        const distinctDefaultAcademicYearsList =
          getDistinctDefaultAcademicYears(defaultAcademicYearsList);

        const distinctDefaultAcademicYearsListObjects =
          distinctDefaultAcademicYearsList?.map?.(
            (item: { id: number; nameEn: string }) => ({
              value: item?.id,
              key: item?.nameEn,
            }),
          );
        setDefaultAcademicYears(distinctDefaultAcademicYearsListObjects);
        setAcademicYear([]);
      }
    } else if (selectedSchool === NEW_TO_SCHOOL) {
      setAcademicYear([]);
      setDefaultAcademicYears([]);
    } else {
      setSelectedMerchantName(
        selectedSchool[0]?.displayNameAr ?? selectedSchool,
      );
      setDefaultAcademicYears([]);
      const academicYearList =
        selectedSchool[0]?.merchantBranchAcademicYears?.map?.(
          (item: MerchantBranchAcademicYear) => ({
            value: item?.academicYear?.id,
            key: item?.academicYear?.nameEn,
          }),
        );

      setAcademicYear(academicYearList);
    }
  };

  const handleLastEducationLevelSelection = (value: string) => {
    setSelectedGrade(value);

    const newSelectedGradeValue: number = academicYear?.find(
      (item: { key: string; value: number }) => {
        return item?.key === value;
      },
    )?.value;
    setLastAcademicYearId(newSelectedGradeValue);
  };

  const fetchSchoolsList = async () => {
    try {
      const merchantList = (await merchantServices.fetchMerchantList(
        {
          statusList: [AccountStatus.PUBLISHED],
        } as MerchantListPayload,
        {
          size: 1000,
        } as MerchantListQueryParams,
      )) as MerchantBranchResponse;
      if (merchantList) {
        const sortedPayload = merchantList.content.sort((a, b) => {
          if (a.merchant.nameEn < b.merchant.nameEn) return -1;
          if (a.merchant.nameEn > b.merchant.nameEn) return 1;
          return 0;
        });
        setSchoolsList([
          ...sortedPayload,
          { id: OTHERS, merchant: { nameEn: OTHERS } },
          { id: NEW_TO_SCHOOL, merchant: { nameEn: NEW_TO_SCHOOL } },
        ]);
      }
    } catch (error) {
      console.error('Error ', error);
    }
  };

  const fetchDefaultAcademicYears = async () => {
    try {
      const response = await fetch(
        `${env.GATEWAY_URL}/public/merchant/academic-year`,
        {
          method: 'GET',
          headers: new Headers({
            'Content-Type': 'application/json',
          }),
        },
      );
      if (!response.ok) {
        throw new Error('Network response was not ok.');
      }
      const jsonResponse: DefaultAcademicYears = await response.json();
      const sortedJsonResponse = jsonResponse.sort((a, b) => {
        if (a.nameEn < b.nameEn) return -1;
        if (a.nameEn > b.nameEn) return 1;
        return 0;
      });
      return sortedJsonResponse;
    } catch (error) {
      console.error('Error ', error);
      return [];
    }
  };

  const getDistinctDefaultAcademicYears = (
    duplicateDefaultAcademicYears: DefaultAcademicYears,
  ) => {
    const uniqueSet = new Set();
    const uniqueDefaultAcademicYears = duplicateDefaultAcademicYears.filter(
      item => {
        if (!uniqueSet.has(item.nameEn)) {
          uniqueSet.add(item.nameEn);
          return true;
        }
        return false;
      },
    );
    return uniqueDefaultAcademicYears;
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
    fetchSchoolsList,
    schoolsList,
    academicYear,
    getDistinctDefaultAcademicYears,
    fetchDefaultAcademicYears,
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
    selectedGrade,
    selectedMerchantName,
    defaultAcademicYears,
    isNew,
    lastAcademicYearId,
    lastMerchantBranchId,
  };
};

export default useOnboardingDataMapper;
