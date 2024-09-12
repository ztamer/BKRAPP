import { useEffect, useState } from 'react';
import { Modal, Text, TouchableWithoutFeedback, View } from 'react-native';
import { useSelector } from 'react-redux';
import { CommonModule } from '@retail/rise-frontend-state-management';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import PinCodeInput from '../PinCode/PinCodeInput';
import { LoggerService } from '@platform/rise-frontend-core';
import { useTranslation } from 'react-i18next';
import { BackIcon } from '@/components/atoms/Icons';
import LottieView from 'lottie-react-native';
import { moderateScale } from '@/helpers/dim';

const OtpModal = (): JSX.Element => {
  const otp: any = useSelector(CommonModule.selectors.getOtpSelector);
  const { t } = useTranslation(['login']);

  const [isOpen, setOpen] = useState<boolean>(true);
  const { gutters, layout, fonts, images } = useTheme();

  const isMobileEdit = false;
  const mobileNumber = '';
  const email = '';

  useEffect(() => {
    otp ? setOpen(true) : setOpen(false);
  }, [otp]);

  const handleFulfill = (code: string) => {
    try {
      otp?.submitChallengeAnswer(code);
    } catch (error) {
      console.error('error', error);
      // TODO: handle error
    }
    LoggerService.log('pin code ===', code);
  };

  const handleClose = () => {
    otp?.cancelChallenge?.();
    setOpen(false);
  };

  return (
    <Modal visible={isOpen}>
      <View
        style={[
          layout.flex_1,
          gutters.padding_10,
          {
            backgroundColor: '#F9FBEA',
          },
        ]}>
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_10,
            layout.itemsCenter,
          ]}>
          <TouchableWithoutFeedback
            style={[gutters.marginTop_5, gutters.marginLeft_20, layout.flex_1]}
            onPress={handleClose}>
            <BackIcon />
          </TouchableWithoutFeedback>
          <View style={[layout.center]}>
            <BaseText
              weight={TextWeight.Bold}
              textAlign={'center'}
              ellipsizeMode={'tail'}
              style={{ alignSelf: 'center' }}
              numberOfLines={1}>
              Verify mobile number
            </BaseText>
          </View>
          <View style={{ width: '10%' }} />
        </View>
        <View
          style={[
            gutters.marginVertical_16,
            layout.justifyBetween,
            gutters.rowGap_14,
          ]}>
          <View style={[layout.center]}>
            <LottieView
              autoPlay
              source={images.animations.wobblingLemon}
              style={{ width: moderateScale(200), height: moderateScale(100) }}
            />
            <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
              {isMobileEdit
                ? t('OTPScreen.CheckSMS')
                : t('OTPScreen.CheckEmail')}
            </BaseText>
          </View>

          <BaseText variant={TextVariant.M} textAlign={'center'}>
            {isMobileEdit ? (
              <>
                We’ve sent you a message with an OTP to your number
                <BaseText
                  style={[gutters.marginTop_5]}
                  variant={TextVariant.M}
                  weight={TextWeight.Bold}>
                  +20 {mobileNumber ?? ''}
                </BaseText>
              </>
            ) : (
              <>
                <BaseText
                  variant={TextVariant.M}
                  style={{
                    margin: 0,
                    padding: 0,
                    fontSize: 12,
                    justifyContent: 'flex-end',
                    textAlign: 'auto',
                  }}>
                  We’ve sent you a message with an OTP to your email address
                </BaseText>{' '}
                <BaseText
                  variant={TextVariant.M}
                  weight={TextWeight.Bold}
                  style={{
                    margin: 0,
                    padding: 0,
                    fontSize: 12,
                    justifyContent: 'flex-end',
                    textAlign: 'auto',
                  }}>
                  {email ?? ''}
                </BaseText>
              </>
            )}
          </BaseText>
          <BaseText variant={TextVariant.M} textAlign={'center'}>
            {isMobileEdit ? (
              <>
                <BaseText
                  variant={TextVariant.M}
                  style={{
                    margin: 0,
                    padding: 0,
                    fontSize: 12,
                    justifyContent: 'flex-end',
                    textAlign: 'auto',
                  }}>
                  Incorrect phone number?
                </BaseText>{' '}
                <BaseText
                  style={[
                    fonts.textUnderLine,
                    fonts.primary,
                    gutters.marginLeft_5,
                  ]}
                  weight={TextWeight.Bold}
                  variant={TextVariant.M}>
                  Change Number
                </BaseText>
              </>
            ) : (
              <>
                Incorrect email address?{' '}
                <Text style={[fonts.bold, fonts.textUnderLine, fonts.primary]}>
                  Change Email
                </Text>
              </>
            )}
          </BaseText>

          <BaseText variant={TextVariant.M} textAlign={'center'}>
            Enter code
          </BaseText>
        </View>
        <PinCodeInput onFulfill={handleFulfill} showTimer />
      </View>
    </Modal>
  );
};

export default OtpModal;
