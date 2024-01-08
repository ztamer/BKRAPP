import React, { useEffect, useState } from 'react';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { BestDealsSection } from '@/components/organism';
import { BaseButton } from '@/components/atoms';
import { Text, View } from 'react-native';
import { DropDownSelectBox } from '@/components/molecules';
import { OrganizationDetails, OrganizationLevel } from '@/__mocks__/simulator';
import { toNumber } from 'lodash';

function OrganizationDetailsScreen({
  navigation,
  route,
}: ApplicationScreenProps<Pages.ORGANIZATION_DETAILS_SCREEN>) {
  const { fonts, gutters } = useTheme();
  const orgDetails = route.params?.orgDetails || {
    id: 1,
    imagePath: require('../../__mocks__/images/home/BIS.png'),
    titleAR: 'British International College',
    title: 'British International College',
    price: ' 300,000',
    academicLevels: OrganizationDetails,
  };
  const [selectedAcademicLevel, setSelectedAcademicLevel] =
    useState<OrganizationLevel>();
  const [categoriesList, setCategoriesList] = useState<
    OrganizationLevel[] | null
  >(null);
  const [organizationList, setOrganizationList] = useState<
    { key: number; value: string }[] | null
  >();
  const handleSelectLevel = (levelId: number) => {
    const selectedLevel = categoriesList?.find(
      (item: OrganizationLevel) => item.levelId === levelId,
    );
    setSelectedAcademicLevel(selectedLevel);
  };
  useEffect(() => {
    if (orgDetails) {
      setCategoriesList(orgDetails?.academicLevels);
    }
  }, [orgDetails]);
  useEffect(() => {
    if (categoriesList) {
      setOrganizationList(
        categoriesList.map(item => ({
          key: item.levelId,
          value: item.levelTitle,
        })),
      );
    }
  }, [categoriesList]);
  const handleLoanSimulatorRequest = () => {
    if (selectedAcademicLevel && selectedAcademicLevel?.academicLevel[0]) {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        academicLevel: selectedAcademicLevel.academicLevel[0],
      });
    } else {
      console.error('Invalid selectedAcademicLevel:', selectedAcademicLevel);
    }
  };

  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      <BestDealsSection
        onPress={() => console.log('press')}
        showDetailsSection={false}
      />
      <View>
        <Text style={[fonts.bold, fonts.textSecondary, fonts.size_32]}>
          {orgDetails?.title}
        </Text>
        {organizationList && (
          <DropDownSelectBox
            setSelected={(val: any) => handleSelectLevel(toNumber(val))}
            data={organizationList}
            save={'key'}
            placeholder={'form_fields.category'}
            defaultOption={organizationList[0]}
            search={false}
            maxWidth={moderateScale(335)}
          />
        )}
      </View>
      <BaseButton
        label={'Apply for loan'}
        onPress={handleLoanSimulatorRequest}
        style={gutters.marginVertical_24}
        labelStyle={fonts.size_10}
        width={moderateScale(101)}
        height={moderateScale(25)}
      />
    </BuisnessProcessWrapper>
  );
}

export default OrganizationDetailsScreen;
