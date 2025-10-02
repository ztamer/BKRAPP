/* eslint-disable no-nested-ternary */

import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  NetworkIcon,
  SendIcon,
  SmallerDownArrowIcon,
} from '@/components/atoms/Icons';
import { MailStyledIcon } from '@/components/atoms/Icons/styled-icons/MailStyledIcon';
import { PhoneStyledIcon } from '@/components/atoms/Icons/styled-icons/PhoneStyledIcon';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Spacer } from '@/components/molecules';
import { SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Pages } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { formatCurrency, formatNumber, isIOS } from '@/helpers/utils';
import { MerchantModule } from '@/store/localStore';
import { setSelectedMerchantAction } from '@/store/localStore/merchantStore/action';
import { getMerchantLoaderSelector } from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  MerchantBranchAcademicYearDto,
  MerchantBranchDto,
} from '@/types/schemas/merchant';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import i18next from 'i18next/index';
import React, { FC, useEffect, useRef, useState } from 'react';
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
import { ImageDisplay } from './MerchantImages/ImageDisplay';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { BusinessProcessService } from '@/store/localStore/businessProcessStore/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { Workflows } from '@/enums/Workflows';
import { type Dispatch } from 'redux';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import useMerchantSelects from '@/hooks/useMerchantSelects';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { LoanRequest } from '@/types/schemas/loan';
import FastImage from 'react-native-fast-image';
import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import * as env from '../../../env.json';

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

export const getIsUserDevice = async () => {
  try {
    const isUserDevice = await CustomBusinessProcessModule.getIsUserDevice();
    return isUserDevice;
  } catch (error) {
    console.error('error getIsUserDevice: ', error);
    return false;
  }
};

export const getIsCustomerBlocked = async () => {
  try {
    const isCustomerBlocked =
      await CustomBusinessProcessModule.getIsCustomerBlocked();
    return isCustomerBlocked;
  } catch (error) {
    console.error('error getIsCustomerBlocked: ', error);
    return false;
  }
};

export const CustomBusinessProcessModule = new BusinessProcessService(
  globalApplicationContext,
);

const MerchantDetailsScreen: FC<
  ApplicationScreenProps<Pages.MERCHANT_DETAILS_SCREEN>
> = ({ navigation, route }) => {
  const { t } = useTranslation(['loan', 'merchant', 'common', 'filter']);
  const dispatch = useDispatch();
  const {
    fonts,
    gutters,
    layout,
    common,
    borders,
    backgrounds,
    colors,
    images,
  } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const orgDetails: MerchantBranchDto = route.params?.orgDetails;

  const getImageDisplayCondtion = () =>
    merchantBranchDetails?.fullUrlLogo && !errorLoadingLogo;
  const getImageLoading = () => loadingLogo;

  const [isExpanded, setIsExpanded] = useState(false);
  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);

  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );

  const {
    selectedAcademicLevel,
    merchantBranchDetails,
    selectedCurriculum,
    selectedAcademicYear,
    bottomSheets,
    selects,
  } = useMerchantSelects({ scrollViewRef });

  const { isUserAuthenticated } = useCurrentUser();
  const isBPLoading: boolean = useSelector(
    BusinessProcessModule.selectors.loadingSelector,
  );
  const { startKeyClockLogin } = useLoginScreenLogic();

  // const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);
  const merchantDetailsLoading = useSelector(getMerchantLoaderSelector);
  const { activeLoans } = useGetLoansMethods();

  useEffect(() => {
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN'));

    dispatch(
      MerchantModule.actions.getMerchantBranchDetails({ id: orgDetails.id }),
    );
    return () => {
      dispatch(MerchantModule.actions.clearMerchantDetails());
    };
  }, []);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleLoanSimulatorRequest = async () => {
    if (!selectedAcademicLevel) {
      console.error('Invalid selectedAcademicLevel:');
      return;
    }

    // check if this device id is linked with an account (user)
    const isUserDeviceActive = await getIsUserDevice();

    const selectedMerchantAction: MerchantBranchAcademicYearDto = {
      id: orgDetails.id,
      merchantName: orgDetails.displayNameEn,
      merchantBranchId: merchantBranchDetails?.curriculumConfig?.find(
        curriculum =>
          isRTL
            ? curriculum.nameAr === selectedCurriculum
            : curriculum.nameEn === selectedCurriculum,
      )?.id,
      academicYear: selectedAcademicLevel.academicYear,
      tuitionFees: {
        id: selectedAcademicLevel?.academicYear?.id,
        minAmount: selectedAcademicLevel.minTuition,
        maxAmount: selectedAcademicLevel.maxTuition,
      },
    };

    if (loanRequest?.status === LoanStatusEnum.TECHNICAL_ERROR) {
      dispatch(
        showAlertAction({
          type: ErrorMsgTypes.Info,
          message: t('loan:TECHNICAL_ERROR_APPLY'),
          isBottomSheet: true,
        }),
      );
      return;
    }

    if (activeLoans?.length) {
      // if user is paying installments, he still can apply for a new loan but BE will handle it & return an error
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
      // if device id is not linked to a user account, we launch loan request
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
      // if device id is linked to a user account, we launch login
      startKeyClockLogin();
      return;
    }

    if (!loanRequest) {
      //added when user unblocked
      getInactiveLoanForm(dispatch, isUserAuthenticated);
      dispatch(setSelectedMerchantAction(selectedMerchantAction));
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName:
          i18next.language === Languages.AR
            ? merchantBranchDetails?.displayNameAr
            : merchantBranchDetails?.displayNameEn,
      });
    }

    if (
      isUserAuthenticated &&
      isUserDeviceActive &&
      loanRequest?.status === LoanStatusEnum.REJECTED
    ) {
      getIsCustomerBlocked().then(isBlocked => {
        if (isBlocked === false) {
          getInactiveLoanForm(dispatch, isUserAuthenticated);
          dispatch(setSelectedMerchantAction(selectedMerchantAction));
          navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
            previousScreenName:
              i18next.language === Languages.AR
                ? merchantBranchDetails?.displayNameAr
                : merchantBranchDetails?.displayNameEn,
          });
        }
      });
    }

    // ?when uncommenting this, add "return" to above block
    // we used to redirect user to home screen if he is authenticated and device is linked to his account and he applies for a loan
    // this is commented because now he can apply for a loan. If it's booked, he can apply for a second loan, if he is paying installments, BE will return error
    // if (isUserDeviceActive && isUserAuthenticated) {
    //   navigation.navigate(Pages.HOME_SCREEN);
    // }
  };

  const renderMerchantImage: ListRenderItem<string> = ({ item }) => (
    <ImageDisplay fileUrl={item} />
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

  const getMerchantImage = (type: string) => {
    switch (type) {
      case 'SCHOOL':
        return images.common.schoolsFullIllustration;
        break;
      case 'UNIVERSITY':
        return images.common.universitiesFullIllustration;
        break;
      case 'NURSERY':
        return images.common.nurseriesFullIllustration;
        break;
      default:
        return images.common.schoolsFullIllustration;
    }
  };

  const merchantDetailsTab = [
    {
      label: t('common:merchantDetailsTab.address'),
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
      label: t('common:merchantDetailsTab.numberOfStudents'),
      description: formatNumber(Number(merchantBranchDetails?.studentNumber ?? 0)),
    },
    {
      label: t('common:merchantDetailsTab.annualFees'),
      description: `${
        new Intl.NumberFormat(i18next.language === 'ar' ? 'ar' : 'en', {
          style: 'currency',
          currency: 'EGP',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(merchantBranchDetails?.minimumFees ?? 0)
      } ${t('loan:to')} ${
        new Intl.NumberFormat(i18next.language === 'ar' ? 'ar' : 'en', {
          style: 'currency',
          currency: 'EGP',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(merchantBranchDetails?.maximumFees ?? 0)
      }`,
      expand: true,
    },
    {
      label: t('common:merchantDetailsTab.admissionStartDate'),
      description: merchantBranchDetails?.admissionStartDate
        ? new Date(merchantBranchDetails?.admissionStartDate).toLocaleString(
            i18next.language === 'ar' ? 'ar' : 'en',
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
            ) : merchantBranchDetails?.consented ? (
              <FlatList
                data={merchantBranchDetails?.images ?? []}
                renderItem={renderMerchantImage}
                horizontal
                keyExtractor={(item, index) => `img-${item}-${index}`}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
              />
            ) : (
              <ImageVariant
                source={getMerchantImage(orgDetails?.academicLevel)}
                style={{
                  objectFit: 'contain',
                  flex: 1,
                }}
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
              <View
                style={[
                  gutters.marginHorizontal_10,
                  {
                    width: merchantBranchDetails?.consented
                      ? moderateScale(250)
                      : '100%',
                  },
                ]}>
                <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                  {isRTL
                    ? merchantBranchDetails?.nameAr
                    : merchantBranchDetails?.nameEn}
                </BaseText>
              </View>
              {merchantBranchDetails?.consented && (
                <View
                  style={[
                    layout.width20,
                    layout.justifyCenter,
                    layout.itemsEnd,
                  ]}>
                  {getImageDisplayCondtion() ? (
                    <FastImage
                      source={{
                        uri: `${env?.GATEWAY_URL}${
                          merchantBranchDetails?.fullUrlLogo ?? ''
                        }`,
                        cache: FastImage.cacheControl.immutable,
                      }}
                      style={[styles.image, borders.rounded_8]}
                      onLoadStart={() => {
                        setLoadingLogo(true);
                      }}
                      onLoadEnd={() => {
                        setLoadingLogo(false);
                      }}
                      onError={() => {
                        console.error(
                          'Error loading imageM: ',
                          merchantBranchDetails?.fullUrlLogo,
                        );
                        setErrorLoadingLogo(true);
                        setLoadingLogo(false);
                      }}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  ) : getImageLoading() ? (
                    <SkeletonCard
                      height={moderateScale(60)}
                      width={moderateScale(50)}
                      style={{
                        borderRadius: 8,
                      }}
                    />
                  ) : (
                    <ImageVariant
                      source={require('@/__mocks__/images/home/BIS.png')}
                      style={[styles.image, borders.rounded_8]}
                    />
                  )}
                </View>
              )}
            </View>
            {merchantBranchDetails?.consented && (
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
                      handleOpenMethods(
                        `mailto:${merchantBranchDetails?.email}`,
                      );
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
            )}
            <View
              style={[
                gutters.rowGap_14,
                merchantBranchDetails?.consented && gutters.marginVertical_16,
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
                merchantBranchDetails?.consented && (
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
                              200,
                            )
                          : merchantBranchDetails?.descriptionEn?.substring(
                              200,
                            ))}
                      {/* Show the rest if expanded */}
                    </BaseText>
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
                )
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
            {merchantDetailsTab.map((tab, index) => (
              <View
                key={index}
                style={[
                  layout.flex_1,
                  gutters.marginTop_14,
                  {
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  },
                  isRTL && layout.rowReverse,
                ]}>
                <View style={{ flex: 1 }}>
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
                      flex: 2,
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
            <View
              style={[
                common.dividerLarge,
                gutters.marginBottom_18,
                gutters.marginTop_10,
                { width: Dim.getHorizontalDimension(400) },
              ]}
            />

            <View style={[gutters.rowGap_14, layout.fullWidth]}>
              {merchantBranchDetails?.consented ? (
                <>
                  <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                    {t('common:TUITION_FEES')}
                  </BaseText>
                  <BaseText variant={TextVariant.M} weight={TextWeight.Medium}>
                    {t('merchant:select_the_student_current_curriculum')}
                  </BaseText>
                </>
              ) : (
                <>
                  <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                    {t('merchant:select_your_education_level')}
                  </BaseText>
                  <BaseText variant={TextVariant.M} weight={TextWeight.Medium}>
                    {t('merchant:select_the_student_current_curriculum')}
                  </BaseText>
                </>
              )}

              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  { gap: 10 },
                  isRTL && layout.rowReverse,
                ]}>
                {selects}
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
            {selectedAcademicLevel && merchantBranchDetails?.consented && (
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
                  {selectedAcademicLevel.minTuition ===
                  selectedAcademicLevel.maxTuition ? (
                    <View style={layout.row}>
                      <BaseText weight={TextWeight.Bold}>
                        {formatCurrency(
                          selectedAcademicLevel.minTuition,
                          true,
                        ) || 0}
                      </BaseText>
                      <BaseText
                        weight={TextWeight.Bold}
                        style={{ fontSize: moderateScale(16), paddingLeft: 4 }}>
                        EGP
                      </BaseText>
                    </View>
                  ) : (
                    <>
                      <BaseText weight={TextWeight.Bold}>
                        {formatCurrency(
                          selectedAcademicLevel.minTuition,
                          true,
                        ) || 0}
                      </BaseText>

                      <BaseText> ~ </BaseText>

                      <View
                        style={[
                          layout.row,
                          gutters.columnGap_5,
                          layout.itemsEnd,
                        ]}>
                        <BaseText
                          weight={TextWeight.Bold}
                          style={{ fontSize: moderateScale(20) }}>
                          {formatCurrency(
                            selectedAcademicLevel.maxTuition,
                            true,
                          ) || 0}
                        </BaseText>
                        <BaseText
                          weight={TextWeight.Bold}
                          style={{
                            fontSize: moderateScale(16),
                            paddingBottom: 1,
                          }}>
                          EGP
                        </BaseText>
                      </View>
                    </>
                  )}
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
            onPress={isBPLoading ? () => {} : handleLoanSimulatorRequest}
            style={[
              gutters.marginBottom_40,
              layout.center,
              backgrounds.primary,
            ]}
            labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
            width={Dim.getFullWidth() * 0.9}
            height={moderateScale(56)}
            withShadow
            isLoadingWithText={isBPLoading}
          />
        </View>
      </ScrollView>
      {bottomSheets}
    </SafeScreen>
  );
};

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
