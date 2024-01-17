import React, { useEffect, useRef, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { AccessoryRenderFunction } from '@/components/atoms/InputText/TextInput';
import { useTranslation } from 'react-i18next';
import { EyeHiddenIcon, EyeIcon } from '@/components/atoms/Icons';
import { LoaderModule } from '@/store/localStore';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import * as WebBrowser from 'expo-web-browser';
import { CurrentUser } from '@/types/schemas/types';
import * as env from '../../../env.json';

type LoginScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.LOGIN_SCREEN
>;
const LoginScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['login', 'common']);
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const textInputRef = useRef<TextInput>(null);
  const [password, setPassword] = useState<string>(__DEV__ ? 'proxym_1T' : '');
  const [username, setUsername] = useState<string>(
    __DEV__ ? '+20 10 1234 5678' : '',
  );
  const [hidePassword, setHidePassword] = useState<boolean>(true);
  const [passwordError, setPasswordError] = useState('');
  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
    setPasswordError('');
  };
  useEffect(() => {
    console.log('use effect startKey Cloack');
    dispatch(AuthModule.actions.startKeycloakLogin());
  }, []);
  const handleSignUp = () => {
    navigation.navigate(Pages.REGISTRATION_SCREEN);
  };
  const handlePassword = (val: string) => {
    setPassword(val);
  };
  const handleUsername = (val: string) => {
    setUsername(val);
  };
  const togglePassword = () => {
    setHidePassword(prevState => !prevState);
  };
  // ********************
  const dispatch = useDispatch();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const path = useSelector(AuthModule.selectors.getKeycloakProcessSelector);
  const { GATEWAY_URL } = env;

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  useEffect(() => {
    console.log('path ---', path);
    if (!currentUser) {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    console.log('isUserAuthenticated', isUserAuthenticated);
    dispatch(LoaderModule.actions.hideLoaderAction());
    if (isUserAuthenticated) {
      // return webviewRef.current && webviewRef.current.goBack();
      console.log('isUserAuthenticated ===> ', isUserAuthenticated);
      console.log('DASHBOARD =>>>>>>>>>>>>>>');
      navigation.navigate(Pages.HOME_SCREEN);
      dispatch(LoaderModule.actions.hideLoaderAction());
    } else {
      dispatch(AuthModule.actions.startKeycloakLogin());
    }
  }, [isUserAuthenticated]);

  useEffect(() => {
    console.log('PATH =', path);
    console.log('path?.url==useEffect =', path?.url);
    if (path?.url) {
      console.log('path?.url===', path?.url);
      void WebBrowser.openAuthSessionAsync(
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `${GATEWAY_URL}${path?.url}?handover-token=${path?.token}`,
      ).then(resp => {
        console.log(resp);
      });
    }
  }, [path?.url]);
  // ********************************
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
              width={moderateScale(24)}
              height={moderateScale(24)}
            />
          </Animated.View>
        ) : (
          <Animated.View entering={ZoomIn} exiting={ZoomOut}>
            <EyeHiddenIcon
              fill={'#00468C'}
              width={moderateScale(24)}
              height={moderateScale(24)}
            />
          </Animated.View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
  return (
    <BuisnessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>
          {t('LoginScreen.Login_sub_title')}
        </Text>
        <Text style={fonts.dark}>{t('LoginScreen.Login_title')}</Text>
        <View
          style={[
            layout.fullWidth,
            gutters.rowGap_12,
            gutters.marginVertical_12,
          ]}>
          <TextInputField
            ref={textInputRef}
            placeholder={'+20-- 12345678901'}
            onChangeText={handleUsername}
            value={username}
          />
          <TextInputField
            ref={textInputRef}
            onChangeText={handlePassword}
            placeholder={t('LoginScreen.Login_Password_Input')}
            value={password}
            rightAccessory={renderEye}
            textContentType={'password'}
            isError={passwordError !== ''}
            errorMessage={'random error msg'}
            secureTextEntry={hidePassword}
          />
        </View>
        <View style={[layout.colCenter, gutters.rowGap_12]}>
          <TouchableOpacity onPress={() => console.log('open terms of use')}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              {t('LoginScreen.Login_ForgetPassword_Text')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              {t('SignUPScreen.SignUP_BTN')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={t('LoginScreen.Login_btn')}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default LoginScreen;
