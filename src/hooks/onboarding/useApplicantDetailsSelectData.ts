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
import { useState, useEffect, Dispatch, SetStateAction } from 'react';
import { useSelector } from 'react-redux';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { useLanguageOrientation } from '../useLanguageOrientation';
import { sortByPrefixAndNumber } from '@/helpers/utils';

interface IUseApplicantDetailsSelectDataProps {
  newReceivedData: Record<string, any> | undefined;
  setLoanRequestMapper: Dispatch<SetStateAction<Record<string, any>>>;
}

const NEW_TO_SCHOOL = 'New to school';
const OTHERS = 'Other school';

const merchantServices = new MerchantServices(globalApplicationContext);

const useApplicantDetailsSelectData = ({
  newReceivedData,
  setLoanRequestMapper,
}: IUseApplicantDetailsSelectDataProps) => {
  const { isRTL } = useLanguageOrientation();

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const currentOnBoardingStep = useSelector(getCurrentStepSelector);

  //Applicant details school and grade selection states:
  const [lastMerchantBranchId, setLastMerchantBranchId] = useState<string>('');
  const [lastMerchantBranchName, setLastMerchantBranchName] =
    useState<string>('');
  const [lastMerchantBranchNameAr, setLastMerchantBranchNameAr] =
    useState<string>('');
  const [lastAcademicYearId, setLastAcademicYearId] = useState<number>();
  const [academicYear, setAcademicYear] = useState<
    Array<{ value: number; key: string; arabic_key: string }>
  >([]);
  const [schoolsList, setSchoolsList] = useState<Array<MerchantBranch>>([]);
  const [isNew, setIsNew] = useState(false);
  const [defaultAcademicYears, setDefaultAcademicYears] = useState<
    Array<{ value: number; key: string; arabic_key: string }>
  >([]);
  const [selectedMerchantName, setSelectedMerchantName] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedGradeAr, setSelectedGradeAr] = useState('');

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
        }

        finalDependent.form_dependent_selectedGrade = selectedGrade;
        finalDependent.form_dependent_selectedGrade_ar = selectedGradeAr;
        finalDependent.form_dependent_form_last_educational_level =
          lastAcademicYearId?.toString() ?? selectedGrade;
        finalDependent.form_dependent_currentAcademicYearId =
          task?.data?.academic_year_id;
      }

      if (lastMerchantBranchName) {
        finalDependent.form_dependent_lastMerchantBranchName =
          lastMerchantBranchName;
      }
      if (lastMerchantBranchNameAr) {
        finalDependent.form_dependent_lastMerchantBranchName_ar =
          lastMerchantBranchNameAr;
      }
      if (lastMerchantBranchId) {
        finalDependent.form_dependent_lastMerchantBranchId =
          lastMerchantBranchId.toString();
      }

      finalDependent.form_dependent_dependent_first_name =
        newReceivedData?.form_dependents?.[0]?.dependent_first_name;
      finalDependent.form_dependent_dependent_last_name =
        newReceivedData?.form_dependents?.[0]?.dependent_last_name;
      finalDependent.form_dependent_studentId =
        newReceivedData?.form_dependents?.[0]?.studentId;

      setLoanRequestMapper(prev => ({
        ...prev,
        ...finalDependent,
      }));
    }
  }, [
    newReceivedData,
    lastAcademicYearId,
    lastMerchantBranchId,
    lastMerchantBranchName,
    lastMerchantBranchNameAr,
    isNew,
    selectedGrade,
  ]);

  const handleLastYearSchoolSelection = async (value: {
    en: string;
    ar: string;
  }) => {
    setLastMerchantBranchId(value.en);
    //reset last educ lvl when changing last year school name
    setSelectedGrade('');
    setLastAcademicYearId(undefined);

    setLastMerchantBranchName(
      // eslint-disable-next-line no-nested-ternary
      value.en === OTHERS
        ? OTHERS
        : value.en === NEW_TO_SCHOOL
        ? NEW_TO_SCHOOL
        : (schoolsList?.find(
            (school: MerchantBranch) => school.id === Number(value.en),
          )?.branchNameEn as string),
    );
    setLastMerchantBranchNameAr(
      // eslint-disable-next-line no-nested-ternary
      value.en === OTHERS
        ? OTHERS
        : value.en === NEW_TO_SCHOOL
        ? NEW_TO_SCHOOL
        : (schoolsList?.find(
            (school: MerchantBranch) => school.id === Number(value.en),
          )?.branchNameAr as string),
    );
    setIsNew(value.en === NEW_TO_SCHOOL);
    const selectedSchool: any =
      // eslint-disable-next-line no-nested-ternary
      value.en === OTHERS
        ? OTHERS
        : value.en === NEW_TO_SCHOOL
        ? NEW_TO_SCHOOL
        : schoolsList?.filter((item: any) => item?.id === Number(value.en));

    if (selectedSchool === OTHERS) {
      const defaultAcademicYearsList = await fetchDefaultAcademicYears();
      if (defaultAcademicYearsList) {
        const sortedDefaultAcademicYearsList = isRTL
          ? defaultAcademicYearsList.sort((a, b) =>
              sortByPrefixAndNumber(a.nameAr, b.nameAr),
            )
          : defaultAcademicYearsList.sort((a, b) =>
              sortByPrefixAndNumber(a.nameEn, b.nameEn),
            );
        const distinctDefaultAcademicYearsList =
          getDistinctDefaultAcademicYears(
            sortedDefaultAcademicYearsList,
            isRTL,
          );

        const distinctDefaultAcademicYearsListObjects: Array<{
          value: number;
          key: string;
          arabic_key: string;
        }> = distinctDefaultAcademicYearsList?.map?.(
          (item: { id: number; nameEn: string; nameAr: string }) => ({
            value: item?.id,
            key: item?.nameEn,
            arabic_key: item?.nameAr,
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
        (selectedSchool[0]?.displayNameAr ?? selectedSchool) as string,
      );
      setDefaultAcademicYears([]);
      const academicYearList: Array<{
        value: number;
        key: string;
        arabic_key: string;
      }> = selectedSchool[0]?.merchantBranchAcademicYears?.map?.(
        (item: MerchantBranchAcademicYear) => ({
          value: item?.academicYear?.id,
          key: item?.academicYear?.nameEn,
          arabic_key: item?.academicYear?.nameAr,
        }),
      );
      const distinctAcademicYearsList = getDistinctAcademicYears(
        academicYearList,
        isRTL,
      );
      const sortedAcademicYearList = isRTL
        ? distinctAcademicYearsList.sort((a, b) =>
            sortByPrefixAndNumber(a.arabic_key, b.arabic_key),
          )
        : distinctAcademicYearsList.sort((a, b) =>
            sortByPrefixAndNumber(a.key, b.key),
          );
      setAcademicYear(sortedAcademicYearList);
    }
  };

  const handleLastEducationLevelSelection = (value: {
    en: string;
    ar: string;
  }) => {
    setSelectedGrade(value.en);
    setSelectedGradeAr(value.ar);

    const newSelectedGradeValue: number | undefined = academicYear?.find(
      (item: { key: string; value: number }) => {
        return item?.key === value.en;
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
        const sortedPayload = isRTL
          ? merchantList.content.sort((a, b) =>
              sortByPrefixAndNumber(a.branchNameAr, b.branchNameAr),
            )
          : merchantList.content.sort((a, b) =>
              sortByPrefixAndNumber(a.branchNameEn, b.branchNameEn),
            );
        setSchoolsList([
          //@ts-ignore-next-line
          ...sortedPayload,
          {
            //@ts-ignore-next-line
            id: OTHERS,
            branchNameEn: OTHERS,
            branchNameAr: OTHERS,
          },
          {
            //@ts-ignore-next-line
            id: NEW_TO_SCHOOL,
            branchNameEn: NEW_TO_SCHOOL,
            branchNameAr: NEW_TO_SCHOOL,
          },
        ]);
      }
    } catch (error) {
      console.error('Error ', error);
    }
  };

  const fetchDefaultAcademicYears = async () => {
    try {
      const jsonResponse: DefaultAcademicYears =
        await merchantServices.getAcademicYear();
      const sortedJsonResponse = isRTL
        ? jsonResponse.sort((a, b) => sortByPrefixAndNumber(a.nameAr, b.nameAr))
        : jsonResponse.sort((a, b) =>
            sortByPrefixAndNumber(a.nameEn, b.nameEn),
          );
      return sortedJsonResponse;
    } catch (error) {
      console.error('Error ', error);
      return [];
    }
  };

  const getDistinctDefaultAcademicYears = (
    duplicateDefaultAcademicYears: DefaultAcademicYears,
    _isRTL: boolean,
  ) => {
    const uniqueSet = new Set<string>();
    const uniqueDefaultAcademicYears = duplicateDefaultAcademicYears.filter(
      item => {
        if (!uniqueSet.has(_isRTL ? item.nameAr : item.nameEn)) {
          uniqueSet.add(_isRTL ? item.nameAr : item.nameEn);
          return true;
        }
        return false;
      },
    );
    return uniqueDefaultAcademicYears;
  };

  const getDistinctAcademicYears = (
    duplicateAcademicYears: {
      value: number;
      key: string;
      arabic_key: string;
    }[],
    _isRTL: boolean,
  ) => {
    const uniqueSet = new Set<string>();
    const uniqueAcademicYears = duplicateAcademicYears.filter(item => {
      if (!uniqueSet.has(_isRTL ? item.arabic_key : item.key)) {
        uniqueSet.add(_isRTL ? item.arabic_key : item.key);
        return true;
      }
      return false;
    });
    return uniqueAcademicYears;
  };

  const lastYearSchoolOptions = schoolsList
    ? schoolsList?.map(item => ({
        value: item.id,
        key: isRTL ? item.branchNameAr : item.branchNameEn,
      }))
    : [];

  return {
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
    fetchSchoolsList,
    defaultAcademicYears,
    lastYearSchoolOptions,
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
