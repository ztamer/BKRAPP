import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { DropDownSelectBox, Spacer } from '@/components/molecules';
import { BackIcon, NetworkIcon } from '@/components/atoms/Icons';
import { MailStyledIcon } from '@/components/atoms/Icons/styled-icons/MailStyledIcon';
import { PhoneStyledIcon } from '@/components/atoms/Icons/styled-icons/PhoneStyledIcon';
import { SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Pages } from '@/enums/Pages';
import { Workflows } from '@/enums/Workflows';
import { Dim, moderateScale } from '@/helpers/dim';
import { MerchantModule } from '@/store/localStore';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { setSelectedMerchantAction } from '@/store/localStore/merchantStore/action';
import { getMerchantBranchs } from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  MerchantBranchAcademicYearDto,
  MerchantBranchDetails,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import i18next from 'i18next/index';
import { toNumber } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  ListRenderItem,
  ScrollView,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ImageSourcePropType } from 'react-native/Libraries/Image/Image';
import { useDispatch, useSelector } from 'react-redux';

function MerchantDetailsScreen({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_DETAILS_SCREEN>) {
  const { t } = useTranslation(['loan']);
  const dispatch = useDispatch();
  const { fonts, gutters, layout, common, borders, backgrounds, colors } =
    useTheme();

  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCurriculum, setSelectedCurriculum] = useState<number>();
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<number>();

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const merchantBranchs: MerchantBranchDetails =
    useSelector(getMerchantBranchs);

  const orgDetails: MerchantBranchDto = route.params?.orgDetails;
  const curriculums = merchantBranchs?.curriculumConfig?.map?.(curriculum => ({
    key: curriculum.id,
    value: curriculum.nameEn,
  }));
  const academicYears = merchantBranchs?.curriculumConfig
    ?.find(
      curriculum => selectedCurriculum && curriculum.id === selectedCurriculum,
    )
    ?.merchantConfig?.map(academicYear => ({
      key: academicYear.id,
      value: academicYear.academicYear.nameEn,
    }));
  const selectedAcademicLevel = merchantBranchs?.curriculumConfig
    ?.find(
      curriculum => selectedCurriculum && curriculum.id === selectedCurriculum,
    )
    ?.merchantConfig?.find(
      academicYear =>
        selectedAcademicYear && academicYear.id === selectedAcademicYear,
    );

  useEffect(() => {
    dispatch(MerchantModule.actions.getMerchantBranchs({ id: orgDetails.id }));
  }, []);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const getSimulatorForm = () => {
    dispatch(
      BusinessProcessModule.actions.getProcessFormAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
      }),
    );
  };

  const handleLoanSimulatorRequest = () => {
    if (selectedAcademicLevel) {
      getSimulatorForm();
      const selectedMerchantAction: MerchantBranchAcademicYearDto = {
        id: orgDetails.id,
        merchantName: orgDetails.merchant?.nameEn,
        merchantBranchId: merchantBranchs?.curriculumConfig?.find(
          curriculum =>
            selectedCurriculum && curriculum.id === selectedCurriculum,
        )?.id,
        academicYear: selectedAcademicLevel.academicYear,
        tuitionFees: {
          id: selectedAcademicLevel.id,
          minAmount: selectedAcademicLevel.minTuition,
          maxAmount: selectedAcademicLevel.maxTuition,
        },
      };

      dispatch(setSelectedMerchantAction(selectedMerchantAction));
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    } else {
      console.error('Invalid selectedAcademicLevel:');
    }
  };

  const renderMerchantImage: ListRenderItem<string> = ({ item }) => (
    <ImageVariant
      source={item as ImageSourcePropType}
      style={[
        borders.rounded_20,
        gutters.marginHorizontal_10,
        {
          width: moderateScale(266),
          height: moderateScale(200),
        },
      ]}
    />
  );

  const aboutMerchantImages: string[] = [
    require('@/theme/assets/images/illustration/board_1.png'),
    require('@/theme/assets/images/illustration/board_1.png'),
    require('@/theme/assets/images/illustration/board_1.png'),
    require('@/theme/assets/images/illustration/board_1.png'),
  ];
  const merchantDetailsTab = [
    { label: 'Address', description: 'Da’ery road, Maadi' },
    { label: 'Curriculum', description: 'IGCSE, American' },
    { label: 'Grades', description: 'Nursery to Sixth Form' },
    { label: 'Gender', description: 'Mixed (Co-education)' },
    { label: 'Number of students', description: '1,000+' },
    { label: 'Annual fees', description: 'EGP 90,000 to EGP 140,000' },
    { label: 'Admission start date', description: 'February 2024' },
  ];
  return (
    <SafeScreen
      title={
        i18next.language === Languages.AR
          ? orgDetails.merchant?.nameAr
          : orgDetails.merchant?.nameEn
      }
      displayBackIcon>
      <ScrollView>
        <View>
          <View
            style={[
              gutters.paddingHorizontal_20,
              layout.center,
              gutters.marginBottom_40,
            ]}>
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
                layout.rowHCenter,
                gutters.marginTop_24,
                layout.justifyBetween,
                layout.fullWidth,
                gutters.paddingHorizontal_10,
              ]}>
              <View style={[layout.width80]}>
                <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                  {orgDetails.merchant?.nameEn}
                </BaseText>
              </View>
              <View
                style={[layout.width20, layout.justifyCenter, layout.itemsEnd]}>
                <ImageVariant
                  source={require('@/__mocks__/images/home/BIS.png')}
                  style={[styles.image, borders.rounded_8]}
                />
              </View>
            </View>
            <View
              style={[
                layout.fullWidth,
                layout.row,
                layout.rowHCenter,
                layout.justifyAround,
                gutters.columnGap_10,
                gutters.paddingTop_20,
              ]}>
              <BaseButton
                type={'primary'}
                label={'Call'}
                onPress={() => console.info('clicked')}
                leftIcon={<PhoneStyledIcon size={moderateScale(20)} />}
                style={[common.borderNone]}
                labelStyle={fonts.size_16}
              />
              <BaseButton
                type={'primary'}
                label={'Mail'}
                onPress={() => console.info('clicked')}
                leftIcon={<MailStyledIcon size={20} />}
                style={[common.borderNone]}
                labelStyle={fonts.size_16}
              />
              <BaseButton
                type={'primary'}
                label={'Site'}
                onPress={handleLoanSimulatorRequest}
                leftIcon={
                  <NetworkIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                  />
                }
                style={[common.borderNone]}
                labelStyle={fonts.size_16}
              />
            </View>
            <View
              style={[
                gutters.rowGap_14,
                gutters.marginVertical_16,
                gutters.paddingBottom_24,
                gutters.paddingTop_15,
                common.dividerLarge,
              ]}>
              <View style={styles.container}>
                <BaseText variant={TextVariant.M}>
                  {orgDetails.descriptionEn?.substring(0, 200)}
                  {/* Show first 200 characters */}
                  {isExpanded && orgDetails.descriptionEn?.substring(200)}
                  {/* Show the rest if expanded */}
                </BaseText>
                {merchantDetailsTab.map((tab, index) => (
                  <View
                    key={index}
                    style={[
                      gutters.marginTop_14,
                      {
                        display: isExpanded ? 'flex' : 'none',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      },
                    ]}>
                    <View>
                      <BaseText variant={TextVariant.M}>{tab.label}</BaseText>
                    </View>
                    <View>
                      <BaseText
                        variant={TextVariant.M}
                        weight={TextWeight.Bold}>
                        {tab.description}
                      </BaseText>
                    </View>
                  </View>
                ))}
                {!isExpanded && orgDetails.descriptionEn?.length > 200 && (
                  <LinearGradient
                    colors={['transparent', '#FAFAFA']}
                    style={styles.background}
                  />
                )}
                {orgDetails.descriptionEn?.length > 200 && (
                  <TouchableOpacity
                    onPress={handleToggle}
                    style={[
                      layout.row,
                      layout.justifyBetween,
                      layout.itemsCenter,
                      gutters.paddingTop_16,
                      common.borderSecondaryReset,
                      {
                        width: Dim.getHorizontalDimension(90),
                      },
                    ]}>
                    <BaseText
                      variant={TextVariant.M}
                      weight={TextWeight.Bold}
                      color={'primary'}>
                      {isExpanded ? 'View Less' : 'View More'}
                    </BaseText>
                    <View>
                      <BackIcon
                        style={[
                          isExpanded
                            ? (layout.rotate90 as StyleProp<ViewStyle>)
                            : (layout.rotate90Inverse as StyleProp<ViewStyle>),
                          gutters.padding_5,
                        ]}
                        fill={backgrounds.primary.backgroundColor}
                        width={moderateScale(16)}
                        height={moderateScale(13)}
                      />
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            <View
              style={[
                gutters.rowGap_14,
                layout.fullWidth,
                gutters.paddingHorizontal_10,
              ]}>
              <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                Tuition fees
              </BaseText>

              <View style={[layout.row, layout.justifyBetween]}>
                {curriculums && (
                  <View style={[layout.col]}>
                    <BaseText variant={TextVariant.M}>
                      {t('OrganizationDetails.Academic_Levels')}
                    </BaseText>
                    <Spacer height={moderateScale(10)} />

                    <DropDownSelectBox
                      setSelected={val => {
                        setSelectedCurriculum(toNumber(val));
                      }}
                      data={curriculums}
                      save={'key'}
                      inputStyles={{
                        color: colors.gray800,
                      }}
                      placeholder={t('OrganizationDetails.Academic_Levels')}
                      defaultOption={curriculums[0]}
                      search={false}
                      dropdownSelectedItemStyles={[
                        backgrounds.primary,
                        { color: colors.gray800 },
                      ]}
                      dropdownTextStyles={{ color: colors.gray800 }}
                      maxWidth={Dim.getFullWidth() * 0.4}
                    />
                  </View>
                )}
                {academicYears && (
                  <View style={[layout.col]}>
                    <BaseText variant={TextVariant.M}>
                      {t('OrganizationDetails.School_year')}
                    </BaseText>
                    <Spacer height={moderateScale(10)} />
                    <DropDownSelectBox
                      setSelected={val => {
                        setSelectedAcademicYear(toNumber(val));
                      }}
                      data={academicYears}
                      save={'key'}
                      inputStyles={{
                        color: colors.gray800,
                      }}
                      placeholder={t('OrganizationDetails.School_year')}
                      defaultOption={academicYears[0]}
                      search={false}
                      dropdownSelectedItemStyles={[
                        backgrounds.primary,
                        { color: colors.gray800 },
                      ]}
                      dropdownTextStyles={{ color: colors.gray800 }}
                      maxWidth={Dim.getFullWidth() * 0.4}
                    />
                  </View>
                )}
              </View>
            </View>
          </View>
          <View style={[layout.row, layout.flex_1, gutters.marginBottom_60]}>
            <LinearGradient
              colors={[
                'rgba(0, 106, 115, 0)',

                'rgba(195, 215, 45, 0)',
                'rgba(0, 106, 115, 0.25)',

                'rgba(195, 215, 45, 0.25)',
              ]}
              // start={{ x: 0, y: 0 }}
              // end={{ x: 1, y: 1 }}
              style={[layout.flex_1]}>
              <Spacer height={moderateScale(200)} />
            </LinearGradient>

            <View
              style={[
                gutters.marginVertical_12,
                gutters.padding_16,
                layout.center,
                layout.fullWidth,
                borders.rounded_20,
                layout.absolute,
                { top: 0 },
              ]}>
              {selectedAcademicLevel && (
                <>
                  <BaseText variant={TextVariant.M}>Tuition fee range</BaseText>
                  <BaseText
                    weight={TextWeight.SemiBold}
                    style={[gutters.marginVertical_16]}>
                    <BaseText weight={TextWeight.Bold}>
                      {selectedAcademicLevel.minTuition || 0} EGP
                    </BaseText>
                    ~
                    <BaseText weight={TextWeight.Bold}>
                      {selectedAcademicLevel.maxTuition || 0} EGP
                    </BaseText>
                  </BaseText>
                </>
              )}
              {!currentLoanRequest || !isUserAuthenticated ? (
                <BaseButton
                  label={t('Apply_btn')}
                  disabled={!selectedAcademicYear}
                  onPress={handleLoanSimulatorRequest}
                  style={[
                    gutters.marginBottom_40,
                    layout.center,
                    backgrounds.primary,
                  ]}
                  labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
                  width={Dim.getFullWidth() * 0.8}
                  height={moderateScale(56)}
                />
              ) : (
                <BaseText
                  textAlign={'center'}
                  color={'gray200'}
                  variant={TextVariant.M}>
                  You have a lone request Under process! you are not allowed to
                  proceed for another
                </BaseText>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: Dim.getDimension(50),
    height: Dim.getDimension(60),
    // marginRight: 40,
  },

  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '100%',
  },
});

export default MerchantDetailsScreen;
