import React, { useEffect, useRef, useState } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { EyeHiddenIcon, EyeIcon, InfoIcon } from '@/components/atoms/Icons';
import { useDispatch, useSelector } from 'react-redux';
import { updatePasswordAction } from '@/store/localStore/userIdentityStore/action';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { TextInput } from 'react-native-gesture-handler';
import { AccessoryRenderFunction } from '@/components/atoms/TextInput/TextInput';

const EditPassword = ({}: UserProfileScreenProps<Pages.EDIT_PASSWORD>) => {
  const { gutters, borders, layout, fonts, common, colors } = useTheme();
  const [password, setPassword] = useState<string>('');

  const dispatch = useDispatch();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const handleSubmitNewPassword = () => {
    if (currentUser) {
      dispatch(
        updatePasswordAction({
          userName: currentUser?.userApp.user.firstName,
          mobile: currentUser?.userApp.user.phoneNumber,
          email: currentUser?.userApp.user.email,
          newPassword: password,
        }),
      );
    }
  };
  // const isValidInput = () => {
  //   const capitalRegex = /[A-Z]/;
  //   const smallRegex = /[a-z]/;
  //   const numberRegex = /[0-9]/;
  //   const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;
  //   const isPasswordValid =
  //     capitalRegex.test(password) &&
  //     smallRegex.test(password) &&
  //     numberRegex.test(password) &&
  //     specialCharRegex.test(password);
  //   if (isPasswordValid) {
  //     setPasswordError('');
  //   } else {
  //     setPasswordError('Password should be valid password!');
  //   }
  //   return isPasswordValid;
  // };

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
  const passwordRules = [
    { text: 'Capital and small letters' },
    { text: 'One number' },
    { text: 'One special character' },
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
              fill={'#00468C'}
              width={moderateScale(19)}
              height={moderateScale(15)}
            />
          </Animated.View>
        ) : (
          <Animated.View entering={ZoomIn} exiting={ZoomOut}>
            <EyeHiddenIcon
              fill={'#00468C'}
              width={moderateScale(19)}
              height={moderateScale(15)}
            />
          </Animated.View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
  return (
    <SafeScreen title={'Change password'} displayBackIcon>
      <View
        style={[
          gutters.marginVertical_16,
          common.width90,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          Enter new password
        </BaseText>
        <View style={[gutters.rowGap_12]}>
          <TextInputField
            ref={textInputRef}
            customStyle={{
              container: {
                width: moderateScale(330),
              },
            }}
            onChangeText={(e: string) => {
              setPassword(e);
            }}
            placeholder={'*********'}
            value={password}
            rightAccessory={renderEye}
            textContentType={'password'}
            isError={passwordError !== ''}
            errorMessage={passwordError}
            secureTextEntry={hidePassword}
          />

          <View>
            <BaseText
              style={{
                width: moderateScale(330),
              }}
              variant={TextVariant.M}
              color={'gray200'}
              textAlign={'left'}>
              Make sure password includes:
            </BaseText>
            {passwordRules.map((rule, index) => (
              <View key={index} style={[layout.row, layout.selfStart]}>
                <InfoIcon fill={colors.success} onPress={() => {}} />
                <BaseText
                  style={{
                    width: moderateScale(330),
                  }}
                  variant={TextVariant.M}
                  color={'gray200'}
                  textAlign={'left'}>
                  {rule.text}
                </BaseText>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={layout.center}>
        <BaseButton
          label={'Update password'}
          onPress={handleSubmitNewPassword}
          style={[
            borders.rounded_16,
            gutters.marginVertical_16,
            gutters.marginBottom_40,
          ]}
          disabled={passwordError !== '' || !password}
          labelStyle={fonts.size_14}
          width={moderateScale(330)}
          height={moderateScale(50)}
        />
      </View>
    </SafeScreen>
  );
};

export default EditPassword;
