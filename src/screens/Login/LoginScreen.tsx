import React, { useRef, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { EyeCloseIcon, EyeIcon } from '@/theme/assets/svg';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
type LoginScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.LOGIN_SCREEN
>;
const LoginScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const textInputRef = useRef<TextInput>(null);
  const [password, setPassword] = useState<string>(__DEV__ ? 'proxym_1T' : '');
  const [username, setUsername] = useState<string>(
    __DEV__ ? '+20 10 1234 5678' : '',
  );
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState('');
  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
  };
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
    setShowPassword(prevState => !prevState);
  };
  return (
    <BuisnessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>
          Welcome back
        </Text>
        <Text style={fonts.dark}>Log in to continue</Text>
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
            placeholder={'password'}
            value={password}
            rightAccessory={() => (
              <TouchableWithoutFeedback
                hitSlop={{ top: 20, bottom: 20, right: 20, left: 20 }}
                style={[layout.center, layout.itemsEnd, layout.z10]}
                onPress={togglePassword}>
                <View>
                  {showPassword ? (
                    <Animated.View entering={ZoomIn} exiting={ZoomOut}>
                      <EyeIcon fill={'#00468C'} />
                    </Animated.View>
                  ) : (
                    <Animated.View entering={ZoomIn} exiting={ZoomOut}>
                      <EyeCloseIcon fill={'#00468C'} />
                    </Animated.View>
                  )}
                </View>
              </TouchableWithoutFeedback>
            )}
            textContentType={'password'}
            isError={passwordError !== ''}
            errorMessage={'random error msg'}
            secureTextEntry={!showPassword}
          />
        </View>
        <View style={[layout.colCenter, gutters.rowGap_12]}>
          <TouchableOpacity onPress={() => console.log('open terms of use')}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              Forget password ?
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={'LOGIN'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default LoginScreen;
