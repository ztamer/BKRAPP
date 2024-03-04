import React, { useEffect, useState } from 'react';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { SafeScreen } from '@/components/template';
import { Dim, moderateScale } from '@/helpers/dim';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import {
  FlatList,
  ListRenderItem,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { DropDownSelectBox, LabeledIcon } from '@/components/molecules';
import { toNumber } from 'lodash';
import { CURRENCY } from '@/enums/Currencies';
import { AcademicLevel, OrganizationLevel } from '@/types/schemas/merchant';
import { useTranslation } from 'react-i18next';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch } from 'react-redux';
import { Workflows } from '@/enums/Workflows';
import { ImageSourcePropType } from 'react-native/Libraries/Image/Image';
import { LetterIcon, NetworkIcon, PhoneIcon } from '@/components/atoms/Icons';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

function MerchantDetailsScreen({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_DETAILS_SCREEN>) {
  const { fonts, gutters, layout, common } = useTheme();
  const orgDetails = route.params?.orgDetails;
  const { t } = useTranslation(['loan']);
  const [selectedAcademicLevel, setSelectedAcademicLevel] =
    useState<OrganizationLevel>();
  const [selectedSubLevel, setSelectedSubLevel] = useState<AcademicLevel>();
  const [categoriesList, setCategoriesList] = useState<
    OrganizationLevel[] | null
  >(null);
  const [organizationList, setOrganizationList] = useState<
    { key: number; value: string }[] | null
  >();
  const [schoolYears, setSchoolYears] = useState<
    { key: number; value: string }[] | null
  >();
  const handleSelectLevel = (levelId: number) => {
    const selectedLevel = categoriesList?.find(
      (item: OrganizationLevel) => item.id === levelId,
    );
    setSelectedAcademicLevel(selectedLevel);
  };
  const handleSelectYear = (yearId: number) => {
    setSelectedSubLevel(
      selectedAcademicLevel?.academicLevels.find(item => {
        return item.id === yearId;
      }),
    );
  };
  useEffect(() => {
    if (selectedAcademicLevel) {
      setSelectedSubLevel(selectedAcademicLevel?.academicLevels[0]);
      const yearsOfSelectedLevel = selectedAcademicLevel?.academicLevels.map(
        (item: AcademicLevel) => {
          return {
            key: item.id,
            value: item.subLevelTitle,
          };
        },
      );
      setSchoolYears(yearsOfSelectedLevel);
    }
  }, [selectedAcademicLevel]);
  useEffect(() => {
    if (orgDetails) {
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

  const renderMerchantImage: ListRenderItem<string> = ({ item }) => (
    <ImageVariant
      source={item as ImageSourcePropType}
      style={[
        common.roundBorder,
        gutters.marginVertical_16,
        {
          width: moderateScale(95),
          height: moderateScale(85),
        },
      ]}
    />
  );
  const aboutMerchantImages: string[] = [
    require('@/theme/assets/images/default-illustration.png'),
    require('@/theme/assets/images/default-illustration.png'),
    require('@/theme/assets/images/default-illustration.png'),
    require('@/theme/assets/images/default-illustration.png'),
    require('@/theme/assets/images/default-illustration.png'),
  ];
  return (
    <SafeScreen title={orgDetails?.name}>
      <ScrollView style={[gutters.marginBottom_80]}>
        <View style={layout.center}>
          <ImageVariant
            source={require('@/__mocks__/images/home/BIS.png')}
            style={[styles.image, common.roundBorder, gutters.marginTop_32]}
          />
          <FlatList
            data={aboutMerchantImages}
            renderItem={renderMerchantImage}
            horizontal
            keyExtractor={(item, index) => `img-${item}-${index}`}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
          />
          <View
            style={[
              layout.row,
              layout.rowHCenter,
              layout.justifyAround,
              gutters.columnGap_20,
            ]}>
            <LabeledIcon
              leftIcon={
                <PhoneIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                />
              }
              rightLabel={'Call'}
              underlineLabel
              onPress={() => console.log('do smthing')}
            />
            <BaseText>|</BaseText>
            <LabeledIcon
              leftIcon={
                <NetworkIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                />
              }
              rightLabel={'Website'}
              underlineLabel
              onPress={() => console.log('do smthing')}
            />
            <BaseText>|</BaseText>
            <LabeledIcon
              leftIcon={
                <LetterIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                />
              }
              rightLabel={'Email'}
              underlineLabel
              onPress={() => console.log('do smthing')}
            />
          </View>
          <View
            style={[
              gutters.rowGap_14,
              gutters.marginVertical_16,
              gutters.paddingBottom_24,
              common.divider,
            ]}>
            <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
              About the school
            </BaseText>
            <BaseText variant={TextVariant.M}>
              Repton Cairo provides inspirational learning opportunities for
              your children, developing, and nurturing them through every stage
              of their education. Our pupils follow the English National
              Curriculum (ENC), organised into 5 Key Stages.
            </BaseText>
          </View>
          <View style={gutters.rowGap_14}>
            <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
              Apply for a loan!
            </BaseText>
            {organizationList && (
              <>
                <BaseText variant={TextVariant.M}>
                  {t('OrganizationDetails.Academic_Levels')}
                </BaseText>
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
            {selectedAcademicLevel && schoolYears && (
              <>
                <BaseText variant={TextVariant.M} textAlign={'left'}>
                  {t('OrganizationDetails.School_year')}
                </BaseText>
                <DropDownSelectBox
                  setSelected={(val: any) => handleSelectYear(toNumber(val))}
                  data={schoolYears}
                  save={'key'}
                  placeholder={'form_fields.category'}
                  defaultOption={schoolYears[0]}
                  search={false}
                  maxWidth={moderateScale(335)}
                />
                {selectedSubLevel && (
                  <BaseText
                    variant={TextVariant.S}
                    style={gutters.marginVertical_16}>
                    {t('SimulatorScreen.Annual_Tuition')}
                    {selectedSubLevel.fees + CURRENCY.EGP}
                  </BaseText>
                )}
              </>
            )}
          </View>
          <BaseText variant={TextVariant.M}>Tuition fee range</BaseText>
          <BaseText
            weight={TextWeight.SemiBold}
            style={[gutters.marginVertical_16]}>
            <BaseText weight={TextWeight.Bold}>90,000 EGP</BaseText>
            __
            <BaseText weight={TextWeight.Bold}>100,000 EGP</BaseText>
          </BaseText>
          <BaseButton
            label={t('Apply_btn')}
            onPress={handleLoanSimulatorRequest}
            style={[
              gutters.marginVertical_16,
              gutters.marginBottom_40,
              layout.center,
            ]}
            labelStyle={fonts.size_16}
            width={moderateScale(259)}
            height={moderateScale(39)}
          />
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: Dim.getDimension(85),
    height: Dim.getDimension(81),
  },
});

export default MerchantDetailsScreen;
