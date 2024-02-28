import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper, TaskScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Workflows } from '@/enums/Workflows';
import { useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { getValifyUserObjectSelector } from '@/store/localStore/valifyStore/selectors';
import { ValifyMock } from '@/__mocks__/valify';
import { OcrResult } from '@/types/schemas/valify';
import { formatDate, generateRandomString } from '@/helpers/utils';
import { useFormTitleAndSubtitle } from '@/hooks/useFormTitleAndSubtitle';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';

const ValifyRecapInformationScreen =
  ({}: ApplicationScreenProps<Pages.VALIFY_RECAP_INFORMATION_SCREEN>) => {
    const { fonts, layout } = useTheme();
    const [userData, setUserData] = useState<any>(null);
    const OCRData = useSelector(getValifyUserObjectSelector);
    const task = useSelector(BusinessProcessModule.selectors.taskSelector);
    const isTaskLoading = useSelector(
      BusinessProcessModule.selectors.continueProcessLoadingSelector,
    );
    const { title, subtitle } = useFormTitleAndSubtitle();

    useEffect(() => {
      let userOCRData;
      if (OCRData && OCRData.ocrResult && OCRData.ocrResult.ocrResult) {
        userOCRData = dataValifyMapper(
          OCRData.ocrResult.ocrResult as OcrResult,
        );
      } else {
        userOCRData = dataValifyMapper(
          ValifyMock.userData.nameValuePairs.ekycResult.vidvocrResult.ocrResult,
        );
      }
      setUserData(userOCRData);
    }, [OCRData]);
    const dataValifyMapper = (ocrResponse: OcrResult) => {
      return {
        form_full_name:
          `${ocrResponse.firstName} ${ocrResponse.fullName}` || '',
        form_first_name: ocrResponse.firstName || '',
        form_last_name: ocrResponse.fullName || '',
        form_address_on_id:
          `${ocrResponse.street} ${ocrResponse.policeStation} ${ocrResponse.governorate}` ||
          '',
        form_street: ocrResponse.street || '',
        form_police_station: ocrResponse.policeStation || '',
        form_governorate: ocrResponse.governorate || '',
        form_date_of_birth: formatDate(ocrResponse.dateOfBirth) || new Date(),
        form_gender: ocrResponse.gender || '',
        form_age: ocrResponse.age || '',
        form_national_id: generateRandomString(12) || '',
        form_id_number: generateRandomString(12) || '',
        form_expiration_date: formatDate(ocrResponse.expiryDate) || new Date(),
        form_marital_status: ocrResponse.maritalStatus || 'S',
        form_profession: ocrResponse.profession || '',
        form_nationality: 'EGP',
        form_release_date: formatDate(ocrResponse.releaseDate) || new Date(),
        form_nid_fcn: ocrResponse.serialNumber || '',
        form_place_of_birth: ocrResponse.birthGovernorate || '',
        form_religion: ocrResponse.religion || '',
        transactionIdFront: ocrResponse.transactionIdFront || '',
        transactionIdBack: ocrResponse.transactionIdBack || '',
      };
    };
    const { openLink } = useLoginScreenLogic();
    return (
      <BusinessProcessWrapper showLanguageButton={false}>
        <View style={[layout.colVCenter, layout.fullWidth, layout.fullHeight]}>
          {task && (
            <TaskScreen
              taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
              task={task}
              isLoading={isTaskLoading}
              clear={() => {
                console.log('************clear**********************');
              }}
              title={title}
              titleStyle={[
                fonts.size_32,
                fonts.bold,
                fonts.textLeft,
                fonts.textSecondary,
              ]}
              onProcessEnd={() => {
                void openLink();
              }}
              additionalData={userData}
              ocrUser={userData}
              subTitle={subtitle}
              subTitleStyle={[fonts.dark]}
            />
          )}
        </View>
      </BusinessProcessWrapper>
    );
  };
export default ValifyRecapInformationScreen;
