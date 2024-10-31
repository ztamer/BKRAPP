import React from 'react';
import { TouchableWithoutFeedback, View, Modal } from 'react-native';
import { Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { Dim, moderateScale } from '@/helpers/dim';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { BackIcon, CloseIcon } from '@/components/atoms/Icons';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import LottieView from 'lottie-react-native';
import { Spacer } from '@/components/molecules';
import PinCodeInput from '@/components/organism/PinCode/PinCodeInput';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';
import { useDispatch, useSelector } from 'react-redux';
import {
  setFinalLoaderAction,
  toggleOtpModalAction,
} from '@/store/localStore/userIdentityStore/action';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { OnboardingForms } from '@/enums/Workflows';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { navigationRef } from '@/navigators/utils';
import { isIOS } from '@/helpers/utils';

const OTPModal = () => {
  const { gutters, layout, fonts, images } = useTheme();
  const { t } = useTranslation(['login']);
  const dispatch = useDispatch();
  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  const {
    otpEmail: email,
    otpPhone: mobileNumber,
    otpType,
    submitOTPChallenge,
    expiryPeriod,
    handleCancel,
    taskData,
    isOtpModalShown,
    isChangeRecipientDisabled,
  } = useOTPChallengeMethods();

  const insets = useSafeAreaInsets();

  const isMobileEdit = otpType === 'phone';

  const handleFulfill = (code: string) => {
    submitOTPChallenge(code, () => {
      if (currentOnboardingStep === OnboardingForms.APPLICANT_DETAILS_V0) {
        dispatch(toggleOtpModalAction(false));
        dispatch(setFinalLoaderAction(true));
      }
    });
  };

  const formatMobileNumber = (phoneNumber: string | null) => {
    return phoneNumber ? `****${phoneNumber.slice(-4)}` : '';
  };

  const formatEmail = (emailAddress: string | null) => {
    if (!emailAddress) return '';
    const [localPart, domain] = emailAddress.split('@');
    return `${localPart[0]}****${localPart[localPart.length - 1]}@${domain}`;
  };

  return (
    <Modal
      visible={isOtpModalShown}
      style={[layout.flex_1, layout.fullHeight]}
      transparent>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: '#F9FBEA',
          paddingTop: isIOS ? insets.top : undefined,
        }}>
        <View
          style={[
            {
              paddingHorizontal: Dim.getHorizontalDimension(20),
              height: Dim.getFullHeight() * 0.7,
              width: Dim.getFullWidth(),
            },
          ]}>
          {/* Title Section */}
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              layout.itemsCenter,
              {
                marginVertical: Dim.getDimension(20),
              },
            ]}>
            {isMobileEdit && (
              <TouchableWithoutFeedback
                style={[layout.flex_1]}
                onPress={handleCancel}>
                <BackIcon />
              </TouchableWithoutFeedback>
            )}
            <View
              style={[layout.flex_1, layout.center, { alignSelf: 'center' }]}>
              <BaseText
                weight={TextWeight.Bold}
                textAlign={'center'}
                ellipsizeMode={'tail'}
                style={{ alignSelf: 'center' }}
                numberOfLines={1}>
                {isMobileEdit
                  ? t('OTPScreen.phone_title')
                  : t('OTPScreen.email_title')}
              </BaseText>
            </View>
            {!isMobileEdit && (
              <TouchableWithoutFeedback
                style={[layout.flex_1]}
                onPress={handleCancel}>
                <CloseIcon />
              </TouchableWithoutFeedback>
            )}
          </View>
          {/* Body section */}
          <View
            style={[
              layout.justifyBetween,
              gutters.rowGap_14,
              {
                flex: 1,
                marginTop: Dim.getDimension(30),
              },
            ]}>
            <View style={[layout.center]}>
              <LottieView
                autoPlay
                source={images.animations.wobblingLemon}
                style={{ width: moderateScale(180), height: moderateScale(80) }}
              />
              <Spacer height={Dim.getDimension(16)} />
              <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
                {isMobileEdit
                  ? t('OTPScreen.CheckSMS')
                  : t('OTPScreen.CheckEmail')}
              </BaseText>
            </View>
            {/* Small description section */}
            <BaseText textAlign={'center'}>
              <BaseText
                style={{ lineHeight: 24 }}
                variant={TextVariant.XM}
                weight={TextWeight.Regular}
                textAlign={'center'}>
                {t('OTPScreen.phone_description')}
                <BaseText
                  style={{ marginTop: Dim.getDimension(5) }}
                  weight={TextWeight.Bold}
                  variant={TextVariant.XM}
                  textAlign={'center'}>
                  {isMobileEdit
                    ? formatMobileNumber(
                        (taskData?.form_mobile_number ??
                          mobileNumber) as string,
                      )
                    : formatEmail((taskData?.form_email ?? email) as string)}
                  .
                </BaseText>
              </BaseText>
            </BaseText>
            {/* Incorrect phone or email section */}
            {!isChangeRecipientDisabled && (
              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  gutters.marginHorizontal_5,
                  gutters.paddingHorizontal_10,
                ]}>
                <BaseText
                  variant={TextVariant.XM}
                  weight={TextWeight.Regular}
                  textAlign={'center'}>
                  {isMobileEdit
                    ? t('OTPScreen.incorrect_phone_question')
                    : t('OTPScreen.incorrect_email_question')}
                </BaseText>
                <TouchableWithoutFeedback
                  onPress={() => {
                    dispatch(toggleOtpModalAction(false));
                    navigationRef?.current?.navigate(
                      Pages.CHANGE_MOBILE_OR_EMAIL,
                    );
                  }}>
                  <BaseText
                    style={[fonts.textUnderLine, fonts.primary]}
                    weight={TextWeight.Bold}
                    variant={TextVariant.XM}>
                    {isMobileEdit
                      ? t('OTPScreen.change_phone')
                      : t('OTPScreen.change_email')}
                  </BaseText>
                </TouchableWithoutFeedback>
              </View>
            )}

            <BaseText
              variant={TextVariant.XM}
              style={{ lineHeight: 24 }}
              textAlign={'center'}>
              {t('OTPScreen.enter_code')}
            </BaseText>
          </View>
          <View style={{ flex: 1, marginTop: moderateScale(30) }}>
            <PinCodeInput
              onFulfill={handleFulfill}
              showTimer
              timeToReach={expiryPeriod ? Number(expiryPeriod) : 30}
              submitTimeout={700}
            />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
export default OTPModal;
