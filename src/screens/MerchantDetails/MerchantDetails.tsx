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
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { setSelectedMerchantAction } from '@/store/localStore/merchantStore/action';
import { useTheme } from '@/theme';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  MerchantBranchAcademicYearDto,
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
  const [isExpanded, setIsExpanded] = useState(false);

  const [initialValue, setInitialValue] = useState<{
    key: number;
    value: string;
  } | null>(null);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const { fonts, gutters, layout, common, borders, backgrounds, colors } =
    useTheme();

  const orgDetails: MerchantBranchDto = route.params?.orgDetails;

  const { t } = useTranslation(['loan']);

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const [selectedAcademicLevel, setSelectedAcademicLevel] =
    useState<MerchantBranchAcademicYearDto>();

  const [academicYearList, setAcademicYearList] = useState<
    MerchantBranchAcademicYearDto[] | null
  >(null);

  const [organizationList, setOrganizationList] = useState<
    { key: number; value: string }[] | null
  >();
  const currentLoanRequest = useSelector(getLoanRequestSelector);

  const handleSelectLevel = (levelId: number) => {
    const selectedLevel = academicYearList?.find(
      (item: MerchantBranchAcademicYearDto) => item.id === levelId,
    );
    if (selectedLevel) {
      setSelectedAcademicLevel({
        ...selectedLevel,
        merchantBranchId: orgDetails.id,
      });
    }
  };

  useEffect(() => {
    if (orgDetails) {
      setAcademicYearList(orgDetails?.merchantBranchAcademicYears);
    }
  }, [orgDetails]);
  useEffect(() => {
    if (academicYearList) {
      setOrganizationList(
        academicYearList.map(item => ({
          key: item.id,
          value:
            i18next.language === Languages.AR
              ? item.academicYear.nameAr
              : item.academicYear.nameEn,
        })),
      );
    }
  }, [academicYearList]);

  useEffect(() => {
    if (organizationList) {
      setInitialValue(organizationList[0]);
    }
  }, [organizationList]);

  const dispatch = useDispatch();
  const getSimulatorForm = () => {
    dispatch(
      BusinessProcessModule.actions.getProcessFormAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
      }),
    );
  };
  const handleLoanSimulatorRequest = () => {
    if (selectedAcademicLevel) {
      void getSimulatorForm();
      dispatch(setSelectedMerchantAction(selectedAcademicLevel));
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
    require('@/theme/assets/images/illustration/board.png'),
    require('@/theme/assets/images/illustration/board.png'),
    require('@/theme/assets/images/illustration/board.png'),
    require('@/theme/assets/images/illustration/board.png'),
    require('@/theme/assets/images/illustration/board.png'),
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
              gutters.marginTop_32,
              layout.justifyBetween,
              layout.fullWidth,
            ]}>
            <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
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
              onPress={handleLoanSimulatorRequest}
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
              onPress={handleLoanSimulatorRequest}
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
              gutters.paddingTop_24,
              common.dividerLarge,
            ]}>
            <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
              About the school
            </BaseText>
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
          <View style={[gutters.rowGap_14]}>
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
                  inputStyles={{
                    color: colors.gray800,
                  }}
                  placeholder={'form_fields.category'}
                  defaultOption={organizationList[0]}
                  search={false}
                  dropdownSelectedItemStyles={[
                    backgrounds.primary,
                    { color: colors.gray800 },
                  ]}
                  dropdownTextStyles={{ color: colors.gray800 }}
                  maxWidth={moderateScale(335)}
                />
              </>
            )}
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
                    {selectedAcademicLevel.tuitionFees.minAmount} EGP
                  </BaseText>
                  ~
                  <BaseText weight={TextWeight.Bold}>
                    {selectedAcademicLevel.tuitionFees.maxAmount} EGP
                  </BaseText>
                </BaseText>
              </>
            )}
            {!currentLoanRequest || !isUserAuthenticated ? (
              <BaseButton
                label={t('Apply_btn')}
                disabled={Boolean(initialValue)}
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
    width: Dim.getDimension(85),
    height: Dim.getDimension(81),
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
