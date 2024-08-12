import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  ArrowPointIcon,
  LetterIcon,
  NetworkIcon,
  PhoneIcon,
} from '@/components/atoms/Icons';
import { DropDownSelectBox } from '@/components/molecules';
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
import { MerchantBranchDto } from '@/types/schemas/merchant';
import {
  AuthModule,
  BusinessProcessModule,
} from '@retail/rise-frontend-state-management';
import i18next from 'i18next/index';
import { toNumber } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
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
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>();
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<number>();

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const merchantBranchs = useSelector(getMerchantBranchs);

  const orgDetails: MerchantBranchDto = route.params?.orgDetails;
  const curriculums = merchantBranchs?.curriculums?.map(curriculum => ({
    key: curriculum.nameEn,
    value: curriculum.nameEn,
  }));
  const academicYears = merchantBranchs?.curriculums
    ?.find(curriculum => curriculum.nameEn === selectedCurriculum)
    ?.academicYears?.map(academicYear => ({
      key: academicYear.nameEn,
      value: academicYear.id,
    }));
  const selectedAcademicLevel = merchantBranchs?.curriculums
    ?.find(curriculum => curriculum.nameEn === selectedCurriculum)
    ?.academicYears?.find(
      academicYear => academicYear.id === selectedAcademicYear,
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
      //TODO: fix this
      if (!merchantBranchs?.id) {
        Alert.alert('merchantBranchId missing in /merchant-branch response');
      }
      if (!orgDetails.id) {
        Alert.alert('merchant id missing in /merchant response');
      }
      if (!selectedAcademicLevel.id) {
        Alert.alert('academicYear id missing in /merchant-branch response');
      }
      if (!selectedAcademicLevel.tuitionFees) {
        Alert.alert('tuitionFees missing in /merchant-branch response');
      }

      dispatch(
        setSelectedMerchantAction({
          merchantBranchId: merchantBranchs?.id,
          id: orgDetails.id,
          academicYear: selectedAcademicLevel,
          tuitionFees: selectedAcademicLevel.tuitionFees,
        }),
      );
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

  return (
    <SafeScreen
      title={
        i18next.language === Languages.AR
          ? orgDetails.merchant?.nameAr
          : orgDetails.merchant?.nameEn
      }
      displayBackIcon>
      <ScrollView>
        <View style={[layout.center, gutters.marginBottom_40]}>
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
              gutters.marginTop_24,
              gutters.columnGap_20,
              layout.justifyBetween,
              layout.width90,
            ]}>
            <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
              {orgDetails.merchant?.nameEn}
            </BaseText>
            <ImageVariant
              source={require('@/__mocks__/images/home/BIS.png')}
              style={[styles.image, borders.rounded_8]}
            />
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
              leftIcon={
                <PhoneIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                  fill={backgrounds.primary.backgroundColor}
                />
              }
              style={[common.borderNone]}
              labelStyle={fonts.size_16}
            />
            <BaseButton
              type={'primary'}
              label={'Mail'}
              onPress={() => console.info('clicked')}
              leftIcon={
                <LetterIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                  fill={backgrounds.primary.backgroundColor}
                />
              }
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
                  fill={backgrounds.primary.backgroundColor}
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
                {orgDetails.descriptionEn.substring(0, 200)}{' '}
                {/* Show first 200 characters */}
                {isExpanded && orgDetails.descriptionEn.substring(200)}{' '}
                {/* Show the rest if expanded */}
              </BaseText>
              {!isExpanded && orgDetails.descriptionEn.length > 200 && (
                <LinearGradient
                  colors={['transparent', '#FAFAFA']}
                  style={styles.background}
                />
              )}
              {orgDetails.descriptionEn.length > 200 && (
                <TouchableOpacity
                  onPress={handleToggle}
                  style={[
                    layout.row,
                    layout.justifyBetween,
                    layout.itemsCenter,
                    gutters.paddingTop_16,
                    common.borderSecondaryReset,
                    {
                      width: Dim.getHorizontalDimension(150),
                    },
                  ]}>
                  <BaseText
                    variant={TextVariant.M}
                    weight={TextWeight.Bold}
                    color={'primary'}>
                    {isExpanded ? 'View Less Details' : 'View More Details'}
                  </BaseText>
                  <View>
                    <ArrowPointIcon
                      style={[
                        isExpanded &&
                          (layout.rotate180 as StyleProp<ViewStyle>),
                        gutters.padding_5,
                      ]}
                      fill={backgrounds.primary.backgroundColor}
                      width={moderateScale(18)}
                      height={moderateScale(18)}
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

            <View style={[layout.row, layout.fullWidth, layout.justifyBetween]}>
              {curriculums && (
                <View style={[layout.col]}>
                  <BaseText variant={TextVariant.M}>
                    {t('OrganizationDetails.Academic_Levels')}
                  </BaseText>
                  <DropDownSelectBox
                    setSelected={val => {
                      setSelectedCurriculum(val as string);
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
                    maxWidth={moderateScale(180)}
                  />
                </View>
              )}
              {academicYears && (
                <View style={[layout.col]}>
                  <BaseText variant={TextVariant.M}>
                    {t('OrganizationDetails.School_year')}
                  </BaseText>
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
                    maxWidth={moderateScale(150)}
                  />
                </View>
              )}
            </View>
          </View>
          <View
            style={[
              gutters.marginVertical_12,
              gutters.padding_16,
              layout.center,
              layout.fullWidth,
              borders.rounded_20,
            ]}>
            {selectedAcademicLevel && (
              <>
                <BaseText variant={TextVariant.M}>Tuition fee range</BaseText>
                <BaseText
                  weight={TextWeight.SemiBold}
                  style={[gutters.marginVertical_16]}>
                  <BaseText weight={TextWeight.Bold}>
                    {selectedAcademicLevel.tuitionFees?.minAmount || 0} EGP
                  </BaseText>
                  ~
                  <BaseText weight={TextWeight.Bold}>
                    {selectedAcademicLevel.tuitionFees?.maxAmount || 0} EGP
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
                labelStyle={[fonts.size_16, { color: '#C3D72D' }]}
                width={moderateScale(259)}
                height={moderateScale(39)}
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
