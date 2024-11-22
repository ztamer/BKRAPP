import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  CloseIcon,
  DropDownArrowIcon,
  NetworkIcon,
  SendIcon,
  SmallerDownArrowIcon,
} from '@/components/atoms/Icons';
import { MailStyledIcon } from '@/components/atoms/Icons/styled-icons/MailStyledIcon';
import { PhoneStyledIcon } from '@/components/atoms/Icons/styled-icons/PhoneStyledIcon';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Spacer } from '@/components/molecules';
import { BottomSheetContainer, SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Modals, Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { isIOS, sortByPrefixAndNumber } from '@/helpers/utils';
import { MerchantModule } from '@/store/localStore';
import { setSelectedMerchantAction } from '@/store/localStore/merchantStore/action';
import {
  getMerchantBranchDetailsSelector,
  getMerchantLoaderSelector,
} from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  MerchantBranchAcademicYearDto,
  MerchantBranchDetails,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import i18next from 'i18next/index';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Linking,
  ListRenderItem,
  ScrollView,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import SelectMerchantLevel from './MerchantDetailsComponents/SelectMerchantLevel';
import { ImageDisplay } from './MerchantImages/ImageDisplay';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { BusinessProcessService } from '@/store/localStore/businessProcessStore/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { Workflows } from '@/enums/Workflows';
import { type Dispatch } from 'redux';
import { useFetchImage } from '@/hooks/useFetchImage';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import FastImage from 'react-native-fast-image';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export const getInactiveLoanForm = async (
  dispatch: Dispatch<any>,
  isUserAuthenticated?: boolean,
) => {
  try {
    const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
    const task = await CustomBusinessProcessModule.getActiveOnboarding(mode);
    dispatch(BusinessProcessModule.actions.getProcessFormSuccessAction(task));
    if (!task) {
      throw new Error('getInactiveLoanForm: no task found');
    }
    if (task.status && task.status !== 'OPENED') {
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {},
          },
        }),
      );
    }
  } catch (error) {
    dispatch(BusinessProcessModule.actions.getProcessFormFailedAction(error));
  }
};

export const CustomBusinessProcessModule = new BusinessProcessService(
  globalApplicationContext,
);

interface SelectProps {
  label: string;
  onPress: () => void;
  value?: string;
  placeholder: string;
}

const SelectComponent = ({
  label,
  value,
  placeholder,
  onPress,
}: SelectProps) => {
  const { layout, gutters, fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <View style={[layout.col, layout.flex_1]}>
      <BaseText variant={TextVariant.M}>{label}</BaseText>
      <Spacer height={moderateScale(10)} />
      <TouchableOpacity
        onPress={() => {
          onPress();
        }}
        style={[
          layout.row,
          isRTL && layout.rowReverse,

          layout.center,
          layout.justifyBetween,
          gutters.paddingHorizontal_16,
          {
            borderWidth: 1,
            borderColor: '#8ABABF',
            borderRadius: 12,
            height: moderateScale(56),
          },
        ]}>
        <BaseText
          weight={value ? TextWeight.SemiBold : TextWeight.Regular}
          variant={TextVariant.M}
          numberOfLines={1}
          ellipsizeMode={'tail'}
          style={[
            layout.fullWidth,
            isRTL && fonts.alignRight,
            { flex: value ? 1 : 0.9 },
          ]}>
          {value || placeholder}
        </BaseText>

        <DropDownArrowIcon width={16} height={16} style={{ flex: 0.1 }} />
      </TouchableOpacity>
    </View>
  );
};

function MerchantDetailsScreen({
  navigation,
  route,
}: ApplicationScreenProps<Pages.MERCHANT_DETAILS_SCREEN>) {
  const { t } = useTranslation(['loan', 'merchant', 'common', 'filter']);
  const dispatch = useDispatch();
  const { fonts, gutters, layout, common, borders, backgrounds, colors } =
    useTheme();
  const { isRTL } = useLanguageOrientation();

  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>();
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<string>();

  const scrollViewRef = React.useRef<ScrollView>(null);
  const educationLevelSheetRef = useRef<BottomSheetModal>(null);
  const gradeBottomSheetRef = useRef<BottomSheetModal>(null);

  const { isUserAuthenticated } = useCurrentUser();
  const merchantBranchDetails: MerchantBranchDetails | null = useSelector(
    getMerchantBranchDetailsSelector,
  );
  const { startKeyClockLogin } = useLoginScreenLogic();
  const { handleFetch, imageData, loading } = useFetchImage();

  // const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);
  const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);
  const { activeLoans } = useGetLoansMethods();

  const orgDetails: MerchantBranchDto = route.params?.orgDetails;
  const curriculums =
    merchantBranchDetails?.curriculumConfig
      ?.map?.(curriculum => ({
        key: curriculum.id,
        value: isRTL ? curriculum.nameAr : curriculum.nameEn,
      }))
      ?.sort((a, b) => sortByPrefixAndNumber(a.value, b.value)) ?? [];

  const academicYears = merchantBranchDetails?.curriculumConfig
    ?.find(
      curriculum =>
        selectedCurriculum &&
        (isRTL
          ? curriculum.nameAr === selectedCurriculum
          : curriculum.nameEn === selectedCurriculum),
    )
    ?.merchantConfig?.map(academicYear => ({
      key: academicYear.id,
      value: isRTL
        ? academicYear.academicYear.nameAr
        : academicYear.academicYear.nameEn,
    }))
    ?.sort((a, b) => sortByPrefixAndNumber(a.value, b.value));

  const selectedAcademicLevel = merchantBranchDetails?.curriculumConfig
    ?.find(
      curriculum =>
        selectedCurriculum &&
        (isRTL
          ? curriculum.nameAr === selectedCurriculum
          : curriculum.nameEn === selectedCurriculum),
    )
    ?.merchantConfig?.find(
      academicYear =>
        selectedAcademicYear &&
        (isRTL
          ? academicYear.academicYear.nameAr === selectedAcademicYear
          : academicYear.academicYear.nameEn === selectedAcademicYear),
    );

  useEffect(() => {
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN'));

    dispatch(
      MerchantModule.actions.getMerchantBranchDetails({ id: orgDetails.id }),
    );
    return () => {
      dispatch(MerchantModule.actions.clearMerchantDetails());
    };
  }, []);

  useEffect(() => {
    if (merchantBranchDetails && merchantBranchDetails?.logo) {
      handleFetch(merchantBranchDetails.logo);
    }
  }, [merchantBranchDetails]);

  const Logo = () => {
    if (imageData && !errorLoadingLogo) {
      return (
        <FastImage
          source={{
            uri: `data:image/png;base64,${imageData.content}`,
            priority: FastImage.priority.normal,
            cache: FastImage.cacheControl.immutable,
          }}
          style={[styles.image, borders.rounded_8]}
          onError={() => {
            console.error('Error loading image');
            setErrorLoadingLogo(true);
          }}
          resizeMode={'contain'}
        />
      );
    }
    if (loading) {
      return (
        <SkeletonCard
          height={moderateScale(60)}
          width={moderateScale(50)}
          style={{
            borderRadius: 8,
          }}
        />
      );
    }
    return (
      <FastImage
        source={require('@/__mocks__/images/home/BIS.png')}
        style={[styles.image, borders.rounded_8]}
      />
    );
  };

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const getIsUserDevice = async () => {
    try {
      const isUserDevice = await CustomBusinessProcessModule.getIsUserDevice();
      return isUserDevice;
    } catch (error) {
      console.error('error getIsUserDevice: ', error);
      return false;
    }
  };

  const handleLoanSimulatorRequest = async () => {
    if (!selectedAcademicLevel) {
      console.error('Invalid selectedAcademicLevel:');
      return;
    }

    const isUserDeviceActive = await getIsUserDevice();
    const selectedMerchantAction: MerchantBranchAcademicYearDto = {
      id: orgDetails.id,
      merchantName: orgDetails.displayNameEn,
      merchantBranchId: merchantBranchDetails?.curriculumConfig?.find(
        curriculum =>
          selectedCurriculum && curriculum.nameEn === selectedCurriculum,
      )?.id,
      academicYear: selectedAcademicLevel.academicYear,
      tuitionFees: {
        id: selectedAcademicLevel?.academicYear?.id,
        minAmount: selectedAcademicLevel.minTuition,
        maxAmount: selectedAcademicLevel.maxTuition,
      },
    };

    if (activeLoans?.length) {
      getInactiveLoanForm(dispatch, isUserAuthenticated);
      dispatch(setSelectedMerchantAction(selectedMerchantAction));
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName:
          i18next.language === Languages.AR
            ? merchantBranchDetails?.displayNameAr
            : merchantBranchDetails?.displayNameEn,
      });
      return;
    }

    if (!isUserDeviceActive) {
      getInactiveLoanForm(dispatch, isUserAuthenticated);
      dispatch(setSelectedMerchantAction(selectedMerchantAction));
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName:
          i18next.language === Languages.AR
            ? merchantBranchDetails?.displayNameAr
            : merchantBranchDetails?.displayNameEn,
      });
      return;
    }

    if (isUserDeviceActive && !isUserAuthenticated) {
      startKeyClockLogin();
      return;
    }

    if (isUserDeviceActive && isUserAuthenticated) {
      navigation.navigate(Pages.HOME_SCREEN);
    }
  };

  const renderMerchantImage: ListRenderItem<string> = ({ item }) => (
    <ImageDisplay fileName={item} />
  );

  const handleOpenMethods = (url: string, isWebSite = false) => {
    try {
      if (isWebSite) {
        Linking.openURL(`http://${url}`);
      }
      Linking.openURL(url);
    } catch (e) {
      console.error('Error opening methods:', e);
    }
  };

  const merchantDetailsTab = [
    {
      label: t('common:merchantDetailsTab.address'), // Translated label
      description: merchantBranchDetails?.address,
      icon: (
        <TouchableOpacity
          style={{ justifyContent: 'center' }}
          onPress={() => {
            if (
              merchantBranchDetails &&
              merchantBranchDetails?.latitude &&
              merchantBranchDetails?.longitude
            ) {
              Linking.openURL(
                `https://www.google.com/maps/search/?api=1&query=${merchantBranchDetails?.latitude},${merchantBranchDetails?.longitude}`,
              );
            }
          }}>
          <SendIcon width={moderateScale(18)} height={moderateScale(18)} />
        </TouchableOpacity>
      ),
      style: {
        color: colors.primaryLimeDark,
      },
    },
    {
      label: t('common:merchantDetailsTab.curriculum'), // Translated label
      description: merchantBranchDetails?.curriculums?.join(', '),
    },
    {
      label: t('common:merchantDetailsTab.grades'), // Translated label
      description: merchantBranchDetails?.strGrades,
      expand: true,
    },
    {
      label: t('common:merchantDetailsTab.numberOfStudents'), // Translated label
      description: merchantBranchDetails?.studentNumber,
    },
    {
      label: t('common:merchantDetailsTab.annualFees'), // Translated label
      description: `EGP ${
        new Intl.NumberFormat('EGP')
          .format(merchantBranchDetails?.minimumFees ?? 0)
          .replaceAll(' ', ',') ?? 0
      } to EGP ${
        new Intl.NumberFormat('EGP')
          .format(merchantBranchDetails?.maximumFees ?? 0)
          .replaceAll(' ', ',') ?? 0
      }`,
      expand: true,
    },
    {
      label: t('common:merchantDetailsTab.admissionStartDate'), // Translated label
      description: merchantBranchDetails?.admissionStartDate
        ? new Date(merchantBranchDetails?.admissionStartDate).toLocaleString(
            'en-US',
            {
              month: 'long',
              year: 'numeric',
            },
          )
        : '-',
    },
  ];

  const gradientsColor = isIOS
    ? ['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.2)']
    : ['transparent', '#FAFAFA'];

  return (
    <SafeScreen
      title={
        i18next.language === Languages.AR
          ? merchantBranchDetails?.displayNameAr
          : merchantBranchDetails?.displayNameEn
      }
      loading={merchantDetailsLoading}
      displayBackIcon>
      <ScrollView ref={scrollViewRef}>
        <View>
          <View
            style={[
              gutters.paddingHorizontal_14,
              layout.center,
              gutters.marginBottom_10,
            ]}>
            {merchantDetailsLoading ? (
              <SkeletonCard
                width={moderateScale(266)}
                height={moderateScale(200)}
                style={{
                  borderRadius: 20,
                  marginHorizontal: moderateScale(10),
                }}
              />
            ) : (
              <FlatList
                data={merchantBranchDetails?.images ?? []}
                renderItem={renderMerchantImage}
                horizontal
                keyExtractor={(item, index) => `img-${item}-${index}`}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
              />
            )}
            <View
              style={[
                layout.rowHCenter,
                gutters.marginTop_24,
                layout.justifyBetween,
                layout.fullWidth,
                isRTL && layout.rowReverse,
              ]}>
              <View style={[gutters.marginHorizontal_10]}>
                <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                  {isRTL
                    ? merchantBranchDetails?.nameAr
                    : merchantBranchDetails?.nameEn}
                </BaseText>
              </View>
              <View
                style={[layout.width20, layout.justifyCenter, layout.itemsEnd]}>
                {Logo()}
              </View>
            </View>
            <View
              style={[
                layout.fullWidth,
                layout.row,
                layout.rowHCenter,
                layout.justifyAround,
                gutters.paddingTop_20,
                gutters.columnGap_12,
                { flexWrap: 'wrap' },
              ]}>
              <BaseButton
                type={'primary'}
                label={t('Buttons.Call')}
                onPress={() => {
                  if (merchantBranchDetails)
                    handleOpenMethods(
                      `tel:${merchantBranchDetails?.phoneNumber}`,
                    );
                }}
                leftIcon={!isRTL && <PhoneStyledIcon size={20} />}
                rightIcon={isRTL && <PhoneStyledIcon size={20} />}
                style={[common.borderNone, isRTL && { width: '40%' }]}
                labelStyle={fonts.size_16}
              />
              <BaseButton
                type={'primary'}
                label={t('Buttons.Mail')}
                onPress={() => {
                  if (merchantBranchDetails)
                    handleOpenMethods(`mailto:${merchantBranchDetails?.email}`);
                }}
                leftIcon={!isRTL && <MailStyledIcon size={20} />}
                rightIcon={isRTL && <MailStyledIcon size={20} />}
                style={[common.borderNone, isRTL && { width: '40%' }]}
                labelStyle={fonts.size_16}
              />
              <BaseButton
                type={'primary'}
                label={t('Buttons.Web')}
                onPress={() => {
                  if (merchantBranchDetails)
                    handleOpenMethods(merchantBranchDetails?.website, true);
                }}
                width={isRTL && moderateScale(150)}
                leftIcon={
                  !isRTL && (
                    <NetworkIcon
                      width={moderateScale(20)}
                      height={moderateScale(20)}
                    />
                  )
                }
                rightIcon={
                  isRTL && (
                    <NetworkIcon
                      width={moderateScale(20)}
                      height={moderateScale(20)}
                    />
                  )
                }
                style={[
                  common.borderNone,
                  isRTL && { marginTop: 20 },
                  !isRTL && { width: '30%' },
                ]}
                labelStyle={fonts.size_16}
              />
            </View>
            <View
              style={[
                gutters.rowGap_14,
                gutters.marginVertical_16,
                gutters.paddingTop_15,
                layout.fullWidth,
              ]}>
              {merchantDetailsLoading ? (
                <View style={{ paddingRight: moderateScale(20), flex: 1 }}>
                  <SkeletonCard
                    height={moderateScale(10)}
                    style={{
                      borderRadius: 20,
                      marginHorizontal: moderateScale(10),
                      marginVertical: moderateScale(5),
                    }}
                  />
                  <SkeletonCard
                    height={moderateScale(10)}
                    style={{
                      borderRadius: 20,
                      marginHorizontal: moderateScale(10),
                      marginVertical: moderateScale(5),
                    }}
                  />
                  <SkeletonCard
                    height={moderateScale(10)}
                    style={{
                      borderRadius: 20,
                      marginHorizontal: moderateScale(10),
                      marginVertical: moderateScale(5),
                    }}
                  />
                  <SkeletonCard
                    height={moderateScale(10)}
                    style={{
                      borderRadius: 20,
                      marginHorizontal: moderateScale(10),
                      marginVertical: moderateScale(5),
                    }}
                  />
                </View>
              ) : (
                <View style={styles.container}>
                  <BaseText
                    textAlign={'justify'}
                    style={{ fontSize: moderateScale(15), color: '#565656' }}>
                    {isRTL
                      ? merchantBranchDetails?.descriptionAr?.substring?.(
                          0,
                          200,
                        )
                      : merchantBranchDetails?.descriptionEn?.substring?.(
                          0,
                          200,
                        )}
                    {/* Show first 200 characters */}
                    {isExpanded &&
                      (isRTL
                        ? merchantBranchDetails?.descriptionAr?.substring?.(
                            0,
                            200,
                          )
                        : merchantBranchDetails?.descriptionEn?.substring(200))}
                    {/* Show the rest if expanded */}
                  </BaseText>
                  {merchantDetailsTab.map((tab, index) => (
                    <View
                      key={index}
                      style={[
                        layout.flex_1,
                        gutters.marginTop_14,
                        {
                          display: isExpanded ? 'flex' : 'none',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        },
                        isRTL && layout.rowReverse,
                      ]}>
                      <View style={isRTL && { flex: 1 }}>
                        <BaseText
                          weight={TextWeight.Regular}
                          style={{
                            fontSize: moderateScale(15),
                          }}>
                          {tab.label}
                        </BaseText>
                      </View>
                      <View
                        style={[
                          {
                            flex: tab?.expand ? 2 : 1,
                            flexDirection: 'row',
                          },
                          !isRTL && {
                            justifyContent: 'flex-end',
                          },
                        ]}>
                        <BaseText
                          variant={TextVariant.M}
                          weight={TextWeight.Bold}
                          style={[
                            tab?.style,
                            {
                              fontSize: moderateScale(15),
                            },
                          ]}>
                          {tab.description}
                        </BaseText>
                        <Spacer width={moderateScale(10)} />
                        {tab?.icon}
                      </View>
                    </View>
                  ))}
                  {!isExpanded &&
                    merchantBranchDetails &&
                    merchantBranchDetails.descriptionEn &&
                    merchantBranchDetails?.descriptionEn?.length > 200 && (
                      <LinearGradient
                        colors={gradientsColor}
                        style={styles.background}
                      />
                    )}
                  {merchantBranchDetails &&
                    merchantBranchDetails.descriptionEn && (
                      <TouchableOpacity
                        onPress={handleToggle}
                        style={[
                          layout.row,
                          layout.justifyBetween,
                          layout.itemsCenter,
                          gutters.paddingTop_16,
                          common.borderSecondaryReset,
                          gutters.columnGap_5,
                          isRTL && layout.rowReverse,
                          {
                            width: Dim.getHorizontalDimension(90),
                          },
                        ]}>
                        <BaseText
                          variant={TextVariant.M}
                          weight={TextWeight.Bold}
                          color={'primary'}
                          style={{ fontSize: moderateScale(16) }}>
                          {isExpanded
                            ? t('filter:VIEW_LESS')
                            : t('filter:VIEW_MORE')}
                        </BaseText>
                        <SmallerDownArrowIcon
                          style={[
                            isExpanded &&
                              (layout.rotate180 as StyleProp<ViewStyle>),
                            gutters.padding_5,
                          ]}
                          fill={'#006A73'}
                          height={moderateScale(15)}
                        />
                      </TouchableOpacity>
                    )}
                </View>
              )}
            </View>
            <View
              style={[
                common.dividerLarge,
                gutters.marginBottom_18,
                gutters.marginTop_10,
                { width: Dim.getHorizontalDimension(400) },
              ]}
            />

            <View style={[gutters.rowGap_14, layout.fullWidth]}>
              {/* TODO (MRM): Add the translation and i18n here */}
              <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                {t('common:TUITION_FEES')}
              </BaseText>

              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  { gap: 10 },
                  isRTL && layout.rowReverse,
                ]}>
                {curriculums && (
                  <SelectComponent
                    label={t('OrganizationDetails.Academic_Levels')}
                    placeholder={t('loan:education_level')}
                    value={selectedCurriculum}
                    onPress={() => educationLevelSheetRef.current?.present()}
                  />
                )}
                <View style={[layout.col, layout.flex_1]}>
                  {academicYears && (
                    <SelectComponent
                      label={t('OrganizationDetails.School_year')}
                      placeholder={t('school_year')}
                      value={selectedAcademicYear}
                      onPress={() => gradeBottomSheetRef?.current?.present()}
                    />
                  )}
                </View>
              </View>
            </View>
          </View>
        </View>
        <View key={'tuition-fees'} style={[layout.row, layout.flex_1]}>
          <View
            style={[
              gutters.padding_16,
              layout.center,
              layout.fullWidth,
              borders.rounded_20,
            ]}>
            {selectedAcademicLevel && (
              <>
                <BaseText variant={TextVariant.M}>
                  {t('common:merchantDetailsTab.tuitionFeeRange')}
                </BaseText>
                <View
                  style={[
                    layout.row,
                    gutters.marginBottom_16,
                    gutters.marginTop_12,
                  ]}>
                  <BaseText weight={TextWeight.Bold}>
                    {selectedAcademicLevel.minTuition || 0}
                  </BaseText>

                  <BaseText> ~ </BaseText>
                  <View
                    style={[layout.row, gutters.columnGap_5, layout.itemsEnd]}>
                    <BaseText
                      weight={TextWeight.Bold}
                      style={{ fontSize: moderateScale(20) }}>
                      {selectedAcademicLevel.maxTuition || 0}
                    </BaseText>
                    <BaseText
                      weight={TextWeight.Bold}
                      style={{ fontSize: moderateScale(16), paddingBottom: 1 }}>
                      EGP
                    </BaseText>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
        <View
          key={'apply-btn'}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}>
          <BaseButton
            label={t('Apply_btn')}
            disabled={!selectedAcademicYear}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onPress={handleLoanSimulatorRequest}
            style={[
              gutters.marginBottom_40,
              layout.center,
              backgrounds.primary,
            ]}
            labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
            width={Dim.getFullWidth() * 0.9}
            height={moderateScale(56)}
            withShadow
          />
        </View>
      </ScrollView>
      <BottomSheetContainer
        name={Modals.EDUCATION_LEVEL_SELECTION}
        ref={educationLevelSheetRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          educationLevelSheetRef &&
          educationLevelSheetRef.current &&
          educationLevelSheetRef.current.close()
        }
        snapPoints={['50%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.paddingTop_20,
            layout.row,
            layout.justifyBetween,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={isRTL ? 'right' : 'left'}
            style={[{ fontSize: moderateScale(24) }]}>
            {t('merchant:select_edu_level')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => educationLevelSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>

        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <SelectMerchantLevel
            defaultValue={selectedCurriculum}
            onChange={value => {
              setSelectedCurriculum(value);
              setSelectedAcademicYear('');
              setTimeout(() => {
                educationLevelSheetRef.current?.close();
              }, 1500);
            }}
            options={curriculums ?? []}
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.GRADE_SELECTION}
        ref={gradeBottomSheetRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          gradeBottomSheetRef &&
          gradeBottomSheetRef.current &&
          gradeBottomSheetRef.current.close()
        }
        snapPoints={['50%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.paddingTop_20,
            layout.row,
            layout.justifyBetween,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={isRTL ? 'right' : 'left'}
            style={[{ fontSize: moderateScale(24) }]}>
            {t('merchant:select_grade')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => gradeBottomSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>
        <BottomSheetScrollView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <SelectMerchantLevel
            defaultValue={selectedAcademicYear}
            onChange={value => {
              setSelectedAcademicYear(value);
              setTimeout(() => {
                gradeBottomSheetRef.current?.close();
                scrollViewRef.current?.scrollToEnd({ animated: true });
              }, 1500);
            }}
            options={academicYears ?? []}
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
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
