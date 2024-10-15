import { OnboardingForms } from '@/enums/Workflows';
import globalApplicationContext from '@/store/globalApplicationContext';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import {
  AccountStatus,
  MerchantListPayload,
  MerchantListQueryParams,
} from '@/store/localStore/merchantStore/types';
import {
  DefaultAcademicYears,
  MerchantBranch,
  MerchantBranchResponse,
} from '@/types/schemas/applicantDetailsTypes';
import { MerchantBranchAcademicYear } from '@/types/schemas/merchant';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import * as env from '../../../env.json';
import { useState, useEffect, Dispatch, SetStateAction } from 'react';
import { useSelector } from 'react-redux';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';

interface IUseApplicantDetailsSelectDataProps {
  newReceivedData: Record<string, any>;
  setUserData: Dispatch<SetStateAction<Record<string, any>>>;
}

const NEW_TO_SCHOOL = 'New to school';
const OTHERS = 'Other school';

const merchantServices = new MerchantServices(globalApplicationContext);

const useApplicantDetailsSelectData = ({
  newReceivedData,
  setUserData,
}: IUseApplicantDetailsSelectDataProps) => {
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const currentOnBoardingStep = useSelector(getCurrentStepSelector);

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

  useEffect(() => {
    if (currentOnBoardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
      const finalDependent: Record<string, any> = {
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

      setUserData(prev => ({
        ...prev,
        ...finalDependent,
      }));
    }
  }, [
    newReceivedData,
    lastAcademicYearId,
    lastMerchantBranchId,
    lastMerchantBranchName,
    isNew,
  ]);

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
          )?.merchant?.nameEn as string),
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
    getDistinctDefaultAcademicYears,
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
    fetchSchoolsList,
    defaultAcademicYears,
    selectedMerchantName,
    lastAcademicYearId,
    lastMerchantBranchId,
    lastMerchantBranchName,
    isNew,
    schoolsList,
    academicYear,
  };
};

export default useApplicantDetailsSelectData;
