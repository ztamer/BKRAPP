import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
  TaskScreen,
} from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Modals, Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { useDispatch, useSelector } from 'react-redux';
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
import { uploadDocumentAction } from '@/store/localStore/userIdentityStore/action';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { CurrentUser } from '@/types/schemas/types';
import { useTheme } from '@/theme';
import { MARITAL_STATUSES } from '@/enums/MaritalStatuses';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';

import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import EditMartialStatus from '../LoanSimulation/EditMartialStatus';

const UserInformationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.USER_INFORMATION_SCREEN>) => {
  const { layout, common } = useTheme();
  const dispatch = useDispatch();

  const editMartialStatusRef = useRef<BottomSheetModal>(null);

  const [userData, setUserData] = useState<any>(null);
  const [stepper, setStepper] = useState<StepsProp | null>(null);

  const OCRData = useSelector(getValifyUserObjectSelector);
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const isTaskLoading = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );

  const [maritalStatus, setMaritalStatus] = useState(
    task?.data?.form_marital_status as MARITAL_STATUSES | undefined,
  );

  useEffect(() => {
    let userOCRData;
    if (OCRData && OCRData.ocrResult && OCRData.ocrResult.ocrResult) {
      userOCRData = dataValifyMapper(OCRData.ocrResult.ocrResult as OcrResult);
    } else {
      userOCRData = dataValifyMapper(
        ValifyMock.userData.nameValuePairs.ekycResult.vidvocrResult.ocrResult,
      );
    }
    setUserData({ ...userOCRData, form_marital_status: 'S' });
  }, [OCRData]);
  useEffect(() => {
    if (currentOnboardingStep && task?.form) {
      const formObj =
        typeof task.form === 'string'
          ? JSON.parse(task.form as string)
          : task.form;
      setStepperObj(formObj.name as string);
    } else {
      if (
        isUserAuthenticated &&
        currentUser &&
        currentUser.userApp?.user?.identityNumber
      ) {
        dispatch(
          getLoanRequestsListAction({
            nid: currentUser.userApp.user.identityNumber,
          }),
        );
      }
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
          { label: 'Applicant details', status: 'future' },
          { label: 'Documents', status: 'future' },
        ]);
        break;
      case OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'current' },
          { label: 'Applicant details', status: 'future' },
          { label: 'Documents', status: 'future' },
        ]);
        break;
      case OnboardingForms.APPLICANT_DETAILS:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Applicant details', status: 'current' },
          { label: 'Documents', status: 'future' },
        ]);
        break;
      case OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'done' },
          { label: 'Applicant details', status: 'done' },
          { label: 'Documents', status: 'current' },
        ]);
        break;
      default:
        setStepper([
          { label: 'National ID', status: 'done' },
          { label: 'Personal info', status: 'current' },
          { label: 'Student info', status: 'future' },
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
        form_updated_police_station: 'اول المنتزه', //TODO: to be updated with address bottom sheet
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
        nbr_dependents: task?.data?.nbr_dependents || 0,
        ...(maritalStatus !== task?.data?.form_marital_status
          ? { form_updated_marital_status: maritalStatus }
          : {}),
        form_updated_street: '١٣ ش محمود صدقى۔سيدى بشر', //TODO: to be updated with address bottom sheet
        form_updated_governorate: 'الإسكندرية', //TODO: to be updated with address bottom sheet
        form_email: task?.data?.form_email || '',
        form_employment_type: task?.data?.form_employment_type || 'S',
        approved_amount: task?.data?.approved_amount || '',
        plan: task?.data?.plan || false,
        academic_year_id: levelDetails.academicYear?.id,
      };
    }

    return userDataObj;
  };

  return (
    <>
      <SafeScreen title={'Loan request'} displayBackIcon>
        {stepper && <Stepper steps={stepper} />}
        <View>
          {task ? (
            <TaskScreen
              taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
              task={task}
              isLoading={isTaskLoading}
              onProcessEnd={() => {
                navigation.navigate(Pages.LOAN_VALIDATION_SCREEN, {
                  requestedAmount: '500.000',
                });
              }}
              change={event => {
                console.log(
                  'Event on change 1',
                  event?.data?.data.propertyContract?.form_property_info,
                );
                console.log(
                  'Event on change 2',
                  event?.data?.data.propertyContract?.form_documentation_number,
                );
                if (task.name === OnboardingForms.LOAN_ENHANCEMENT_DOCUMENTS) {
                  dispatch(
                    uploadDocumentAction({
                      file: event?.data?.data.propertyContract
                        .form_documentation_number,
                    }),
                  );
                }
                if (task.name === OnboardingForms.APPLICANT_DETAILS) {
                  setUserData(null);
                }
              }}
              onCustomEvent={(type: string) => {
                if (type === 'editMaritalStatus') {
                  editMartialStatusRef?.current?.present();
                } else if (type === 'editAddress') {
                  // editAddressRef?.current?.present();
                }
              }}
              additionalData={{
                ...userData,
              }}
              ocrUser={{ ...userData }}
              submissionData={{
                ...userData,
              }}
            />
          ) : null}
        </View>
      </SafeScreen>

      <BottomSheetContainer
        name={Modals.EDIT_MARTIAL_STATUS}
        ref={editMartialStatusRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          editMartialStatusRef &&
          editMartialStatusRef.current &&
          editMartialStatusRef.current.close()
        }
        snapPoints={['50%', '50%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              editMartialStatusRef.current?.close();
            }}
            actionText={'Edit marital status'}>
            <EditMartialStatus
              defaultValue={maritalStatus}
              onChange={newMaritalStatus => {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                setMaritalStatus(newMaritalStatus);
                editMartialStatusRef.current?.close();
              }}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    </>
  );
};
export default UserInformationScreen;
