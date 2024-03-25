import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeScreen, TaskScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useSelector } from 'react-redux';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import {
  getCurrentStepSelector,
  getValifyUserObjectSelector,
} from '@/store/localStore/userIdentityStore/selectors';
import { ValifyMock } from '@/__mocks__/valify';
import { OcrResult } from '@/types/schemas/valify';
import { formatDate, generateRandomString } from '@/helpers/utils';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';

const UserInformationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.USER_INFORMATION_SCREEN>) => {
  const [userData, setUserData] = useState<any>(null);
  const OCRData = useSelector(getValifyUserObjectSelector);
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const [stepper, setStepper] = useState<StepsProp | null>(null);
  useEffect(() => {
    let userOCRData;
    if (OCRData && OCRData.ocrResult && OCRData.ocrResult.ocrResult) {
      userOCRData = dataValifyMapper(OCRData.ocrResult.ocrResult as OcrResult);
    } else {
      userOCRData = dataValifyMapper(
        ValifyMock.userData.nameValuePairs.ekycResult.vidvocrResult.ocrResult,
      );
    }
    setUserData(userOCRData);
  }, [OCRData]);
  useEffect(() => {
    if (currentOnboardingStep && task.form) {
      setStepperObj(task.name as string);
    } else {
      navigation.navigate(Pages.LOAN_VALIDATION_SCREEN, {
        requestedAmount: '500.000',
      });
    }
  }, [task]);
  const setStepperObj = (taskName: string) => {
    switch (taskName) {
      case OnboardingForms.VALIFY_FORM:
        setStepper([
          { label: 'National ID', status: 'current' },
          { label: 'Personal info', status: 'future' },
          { label: 'Children details', status: 'future' },
        ]);
        break;
      case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'current' },
          { label: 'Children details', status: 'future' },
        ]);
        break;
      case OnboardingForms.APPLICANT_DETAILS:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Children details', status: 'future' },
        ]);
        break;
      default:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Children details', status: 'future' },
        ]);
        break;
    }
  };
  const dataValifyMapper = (ocrResponse: OcrResult) => {
    let userDataObj = {};
    if (!isUserAuthenticated) {
      userDataObj = {
        form_full_name:
          `${ocrResponse.firstName} ${ocrResponse.fullName}` || '',
        form_first_name: ocrResponse.firstName || '',
        form_last_name: ocrResponse.fullName || '',
        form_address_on_id:
          `${ocrResponse.street} ${ocrResponse.policeStation} ${ocrResponse.governorate}` ||
          '',
        form_street: ocrResponse.street || '',
        showAddressBlock: true,
        form_police_station: ocrResponse.policeStation || '',
        form_governorate: ocrResponse.governorate || '',
        form_date_of_birth: formatDate(ocrResponse.dateOfBirth) || new Date(),
        form_gender: ocrResponse.gender || '',
        form_age: ocrResponse.age || '',
        form_national_id: generateRandomString(12) || '',
        form_id_number: generateRandomString(12) || '',
        form_expiration_date: formatDate(ocrResponse.expiryDate) || new Date(),
        form_marital_status: ocrResponse.maritalStatus,
        form_profession: ocrResponse.profession || '',
        form_nationality: 'EGP',
        form_release_date: formatDate(ocrResponse.releaseDate) || new Date(),
        form_nid_fcn: ocrResponse.serialNumber || '',
        form_place_of_birth: ocrResponse.birthGovernorate || '',
        form_religion: ocrResponse.religion || '',
        transactionIdFront: ocrResponse.transactionIdFront || '',
        transactionIdBack: ocrResponse.transactionIdBack || '',
        nbr_dependents: 1,
      };
    }
    return userDataObj;
  };
  return (
    <SafeScreen title={'Loan request'} displayBackIcon>
      {stepper && <Stepper steps={stepper} />}
      <View>
        {task && (
          <TaskScreen
            taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
            task={task}
            isLoading={isTaskLoading}
            clear={() => {
              console.log('************clear**********************');
            }}
            onProcessEnd={() => {
              navigation.navigate(Pages.LOAN_VALIDATION_SCREEN, {
                requestedAmount: '500.000',
              });
            }}
            onCustomEvent={() => {
              console.log('onCustomEvent');
            }}
            additionalData={userData}
            ocrUser={userData}
          />
        )}
      </View>
    </SafeScreen>
  );
};
export default UserInformationScreen;
