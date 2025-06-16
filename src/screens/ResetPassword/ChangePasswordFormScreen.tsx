import React, { useEffect, useRef, useState } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { AppScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import {
  EmptyCheckboxIcon,
  EyeHiddenIcon,
  EyeIcon,
  SuccessCheckBoxIcon,
} from '@/components/atoms/Icons';
import { useDispatch, useSelector } from 'react-redux';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { TextInput } from 'react-native-gesture-handler';
import { AccessoryRenderFunction } from '@/components/atoms/TextInput/TextInput';
import { useTranslation } from 'react-i18next';
import { resumeResetPasswordAction } from '@/store/localStore/authLocalStore/action';
import {
  getAuthLocalLoading,
  getResetPassResponse,
  getResumeResetPassResponse,
} from '@/store/localStore/authLocalStore/selectors';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import { AuthLocalModule } from '@/store/localStore';
import { disableChangeRecipientAction } from '@/store/localStore/userIdentityStore/action';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { ErrorMsgTypes } from '@/enums/CustomToast';

type ResetPasswordResponse = {
  businessCode: string;
  fallbackMessage: string;
  requestId: string;
  key: string;
};

const ChangePasswordFormScreen = ({
  navigation,
}: AppScreenProps<Pages.CHANGE_PASSWORD_FORM_SCREEN>) => {
  const { gutters, borders, layout, fonts, colors } = useTheme();
  const [password, setPassword] = useState<string>('');
  useBottomTabToggle({ navigation });

  const dispatch = useDispatch();
  const { isRTL } = useLanguageOrientation();

  const resumeResetPassRespone = useSelector(getResumeResetPassResponse);

  const resumeResetPassLoading = useSelector(getAuthLocalLoading);
  const resetPasswordResponse: ResetPasswordResponse =
    useSelector(getResetPassResponse);

  const handleSubmitNewPassword = () => {
    if (password && !!resetPasswordResponse)
      dispatch(
        resumeResetPasswordAction({
          key: resetPasswordResponse.key,
          password,
          requestId: resetPasswordResponse.requestId,
          passwordConfirmed: password,
          clazz: 'com.proxym.fab.backend.customer.dto.NewPasswordModel',
        }),
      );
  };

  const handleResetStates = () => {
    dispatch(AuthLocalModule.actions.clearResumeResetPasswordAction());
    dispatch(AuthLocalModule.actions.clearResetPasswordAction());
  };

  useEffect(() => {
    dispatch(disableChangeRecipientAction(false));
  }, []);

  useEffect(() => {
    if (resumeResetPassRespone !== null) {
      handleResetStates();
      navigation.reset({
        index: 0,
        routes: [{ name: Pages.HOME_SCREEN }],
      });
      dispatch(
        showAlertAction({
          message: t('common:Password_changed'),
          type: ErrorMsgTypes.Success,
          duration: 2000,
        }),
      );
      // startKeyClockLogin();
    }
    return () => {
      handleResetStates();
    };
  }, [resumeResetPassRespone]);

  useEffect(() => {
    const isValidInput = () => {
      const capitalRegex = /[A-Z]/;
      const smallRegex = /[a-z]/;
      const numberRegex = /[0-9]/;
      const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;
      const isPasswordValid =
        capitalRegex.test(password) &&
        smallRegex.test(password) &&
        numberRegex.test(password) &&
        specialCharRegex.test(password);
      if (isPasswordValid) {
        setPasswordError('');
      } else {
        setPasswordError('You should enter a valid password!');
      }
      return isPasswordValid;
    };
    if (password) {
      isValidInput();
    }
  }, [password]);
  const { t } = useTranslation(['profile', 'common']);
  const passwordRules: {
    text: string;
    evaluator: RegExp;
  }[] = [
    {
      text: t('password_min_length'),
      evaluator: /^.{8,}$/,
    },
    {
      text: t('password_min_uppercase'),
      evaluator: /[A-Z]/,
    },
    {
      text: t('password_min_lowercase'),
      evaluator: /[a-z]/,
    },
    {
      text: t('password_min_number'),
      evaluator: /[0-9]/,
    },
    {
      text: t('password_min_special_char'),
      evaluator: /[!@#$%^&*_]/,
    },
  ];
  const textInputRef = useRef<TextInput>(null);
  const [hidePassword, setHidePassword] = useState<boolean>(true);
  const [passwordError, setPasswordError] = useState('');
  const togglePassword = () => {
    setHidePassword(prevState => !prevState);
  };
  const renderEye: AccessoryRenderFunction = () => (
    <TouchableWithoutFeedback
      hitSlop={{ top: 20, bottom: 20, right: 20, left: 20 }}
      style={[layout.center, layout.itemsEnd, layout.z10]}
      onPress={togglePassword}>
      <View>
        {!hidePassword ? (
          <Animated.View entering={ZoomIn} exiting={ZoomOut}>
            <EyeIcon
              fill={'#006A73'}
              width={moderateScale(19)}
              height={moderateScale(15)}
            />
          </Animated.View>
        ) : (
          <Animated.View entering={ZoomIn} exiting={ZoomOut}>
            <EyeHiddenIcon
              fill={'#006A73'}
              width={moderateScale(19)}
              height={moderateScale(15)}
            />
          </Animated.View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
  return (
    <SafeScreen title={t('change_password_title')} displayBackIcon>
      <View
        style={[
          layout.height95,
          layout.justifyBetween,
          gutters.marginVertical_16,
          gutters.paddingHorizontal_20,
        ]}>
        <View style={[layout.col, layout.justifyBetween, gutters.rowGap_14]}>
          <BaseText
            style={{
              color: colors.gray500,
              fontWeight: '400',
              fontSize: moderateScale(16),
            }}>
            {t('change_password_label')}
          </BaseText>
          <View style={[gutters.rowGap_12]}>
            <TextInputField
              ref={textInputRef}
              onChangeText={(e: string) => {
                setPassword(e);
              }}
              value={password}
              rightAccessory={renderEye}
              textContentType={'password'}
              secureTextEntry={hidePassword}
              customStyle={{
                textContainer: {
                  borderWidth: 2,
                  borderColor: 'rgba(0, 106, 115, 1)',
                  shadowColor: '#006A73',
                  backgroundColor: '#fff',
                  shadowOffset: { width: 1, height: 1 },
                  shadowOpacity: 0.4,
                  shadowRadius: 20,
                  elevation: 5,
                  ...borders.rounded_12,
                  ...gutters.paddingHorizontal_16,
                },
                text: [
                  fonts.size_16,
                  {
                    fontWeight: '100',
                  },
                ],
              }}
            />

            <View style={[layout.col, gutters.rowGap_5]}>
              <BaseText
                variant={TextVariant.M}
                color={'bodyGray2'}
                textAlign={isRTL ? 'right' : 'left'}>
                {t('password_rules_title')}
              </BaseText>
              {passwordRules.map((rule, index) => (
                <View
                  key={index}
                  style={[
                    layout.row,
                    !isRTL && layout.selfStart,
                    gutters.columnGap_10,
                    isRTL && layout.rowReverse,
                  ]}>
                  {rule.evaluator.test(password) ? (
                    <SuccessCheckBoxIcon
                      width={moderateScale(16)}
                      height={moderateScale(20)}
                    />
                  ) : (
                    <EmptyCheckboxIcon
                      width={moderateScale(15)}
                      height={moderateScale(20)}
                    />
                  )}
                  <BaseText
                    variant={TextVariant.M}
                    color={
                      rule.evaluator.test(password) ? 'primary' : 'bodyGray2'
                    }
                    textAlign={isRTL ? 'right' : 'left'}>
                    {rule.text}
                  </BaseText>
                </View>
              ))}
            </View>
          </View>
        </View>
        <View style={(layout.center, layout.fullWidth)}>
          <BaseButton
            label={t('update_password_action_label')}
            onPress={handleSubmitNewPassword}
            type={'darkPrimary'}
            width={layout.fullWidth}
            withShadow
            isLoading={resumeResetPassLoading}
            disabled={
              passwordError !== '' || !password || resumeResetPassLoading
            }
            labelStyle={[{ color: '#C3D72D' }]}
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default ChangePasswordFormScreen;
