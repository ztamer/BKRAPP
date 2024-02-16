import React, { useEffect, useState } from 'react';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { BestDealsSection } from '@/components/organism';
import { BaseButton } from '@/components/atoms';
import { Text, TouchableOpacity, View } from 'react-native';
import { DropDownSelectBox } from '@/components/molecules';
import { toNumber } from 'lodash';
import { CURRENCY } from '@/enums/Currencies';
import { AcademicLevel, OrganizationLevel } from '@/types/schemas/merchant';
import { useTranslation } from 'react-i18next';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch } from 'react-redux';
import { Workflows } from '@/enums/Workflows';

function OrganizationDetailsScreen({
  navigation,
  route,
}: ApplicationScreenProps<Pages.ORGANIZATION_DETAILS_SCREEN>) {
  const { fonts, gutters, layout, borders, common } = useTheme();
  const orgDetails = route.params?.orgDetails;
  const { t } = useTranslation(['loan']);
  const [selectedAcademicLevel, setSelectedAcademicLevel] =
    useState<OrganizationLevel>();
  const [selectedSubLevel, setSelectedSubLevel] = useState<AcademicLevel>();
  const [selectedId, setSelectedID] = useState<number>(0);
  const [categoriesList, setCategoriesList] = useState<
    OrganizationLevel[] | null
  >(null);
  const [organizationList, setOrganizationList] = useState<
    { key: number; value: string }[] | null
  >();
  const handleSelectLevel = (levelId: number) => {
    const selectedLevel = categoriesList?.find(
      (item: OrganizationLevel) => item.id === levelId,
    );
    setSelectedAcademicLevel(selectedLevel);
  };
  useEffect(() => {
    if (selectedAcademicLevel) {
      setSelectedSubLevel(selectedAcademicLevel?.academicLevels[0]);
    }
  }, [selectedAcademicLevel]);
  useEffect(() => {
    if (orgDetails) {
      console.log('ORG DETAILS -----', orgDetails);
      setCategoriesList(orgDetails?.organizationLevels);
    }
  }, [orgDetails]);
  useEffect(() => {
    if (categoriesList) {
      setOrganizationList(
        categoriesList.map(item => ({
          key: item.id,
          value: item.levelTitle,
        })),
      );
    }
  }, [categoriesList]);
  const dispatch = useDispatch();
  const getSimulatorForm = () => {
    dispatch(
      BusinessProcessModule.actions.getProcessFormAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
      }),
    );
  };
  const handleLoanSimulatorRequest = () => {
    if (selectedSubLevel) {
      void getSimulatorForm();
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        academicLevel: selectedSubLevel,
      });
    } else {
      console.error('Invalid selectedAcademicLevel:', selectedSubLevel);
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
          {orgDetails?.name}
        </Text>
        {organizationList && (
          <>
            <Text
              style={[
                fonts.textSecondary,
                fonts.size_16,
                gutters.marginVertical_12,
              ]}>
              {t('OrganizationDetails.Academic_Levels')}
            </Text>
            <DropDownSelectBox
              setSelected={(val: any) => handleSelectLevel(toNumber(val))}
              data={organizationList}
              save={'key'}
              placeholder={'form_fields.category'}
              defaultOption={organizationList[0]}
              search={false}
              maxWidth={moderateScale(335)}
            />
          </>
        )}
      </View>
      {selectedAcademicLevel && (
        <View style={gutters.marginVertical_24}>
          <View
            style={[
              layout.itemsCenter,
              layout.row,
              layout.justifyBetween,
              { maxWidth: moderateScale(350) },
            ]}>
            {selectedAcademicLevel.academicLevels.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  borders.rounded_24,
                  gutters.marginHorizontal_5,
                  index === selectedId
                    ? common.backgroundBlue
                    : common.backgroundDisabledBlue,
                  { width: moderateScale(80), height: moderateScale(26) },
                ]}
                onPress={() => {
                  setSelectedID(index);
                  setSelectedSubLevel(item);
                }}>
                <Text
                  style={[fonts.textLight, fonts.size_16, layout.selfCenter]}>
                  {item.subLevelTitle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {selectedSubLevel && (
            <Text
              style={[
                fonts.textLeft,
                fonts.textDark,
                fonts.size_16,
                gutters.marginVertical_16,
              ]}>
              {t('SimulatorScreen.Annual_Tuition')}
              {selectedSubLevel.fees + CURRENCY.EGP}
            </Text>
          )}
        </View>
      )}
      <BaseButton
        label={t('Apply_btn')}
        onPress={handleLoanSimulatorRequest}
        style={gutters.marginVertical_20}
        labelStyle={fonts.size_16}
        width={moderateScale(259)}
        height={moderateScale(39)}
      />
    </BuisnessProcessWrapper>
  );
}

export default OrganizationDetailsScreen;
