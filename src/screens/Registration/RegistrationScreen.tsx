import React, { useRef, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
} from '@/components/template';
import { EyeCloseIcon, EyeIcon } from '@/theme/assets/svg';
import { moderateScale } from '@/helpers/dim';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import CheckBox from '@/components/atoms/CheckBox';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { TermsAndPoliciesModal } from '../Modals';
type RegistrationScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.REGISTRATION_SCREEN
>;
const RegistrationScreen = () => {
  const { fonts, layout, gutters, common } = useTheme();
  const navigation = useNavigation<RegistrationScreenNavigationProp>();
  const textInputRef = useRef<TextInput>(null);
  const [password, setPassword] = useState<string>(__DEV__ ? 'proxym_1T' : '');
  const [username, setUsername] = useState<string>(
    __DEV__ ? '+20 10 1234 5678' : '',
  );
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [passwordError, _setPasswordError] = useState('');
  const termsAndPoliciesModalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (termsAndPoliciesModalRef.current) {
      termsAndPoliciesModalRef.current.close();
    }
  };
  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
  };
  const handleAlreadyRegistred = () => {
    navigation.navigate(Pages.LOGIN_SCREEN);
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
          Registration
        </Text>
        <Text style={fonts.dark}>
          Let’s get started with your mobile number
        </Text>
        <View
          style={[
            layout.fullWidth,
            gutters.rowGap_12,
            gutters.marginVertical_12,
          ]}>
          <TextInputField
            ref={textInputRef}
            placeholder={'+20-- Mobile Number'}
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
        <View style={[layout.row]}>
          <CheckBox
            selected={true}
            labelWidth={moderateScale(200)}
            label={'I have read and accept the FAB'}
            onPress={() => console.log('handleReadAll')}
            showCheckBox
          />
          <TouchableOpacity
            onPress={() => termsAndPoliciesModalRef?.current?.present()}>
            <Text style={[fonts.textUnderLine, fonts.textTermsOfUse]}>
              Terms of use
            </Text>
          </TouchableOpacity>
        </View>
        <View style={[layout.row, gutters.columnGap_10]}>
          <Text style={fonts.textSecondary}> I have already </Text>
          <TouchableOpacity onPress={handleAlreadyRegistred}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              An account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={'Continue'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
      <BottomSheetContainer
        name={Modals.TERMS_AND_Conditions_MODAL}
        ref={termsAndPoliciesModalRef}
        handleComponent={() => <View />}
        enableDismissOnClose={true}
        onDismiss={closeBottomSheet}
        snapPoints={['95%']}>
        <TermsAndPoliciesModal close={closeBottomSheet} />
      </BottomSheetContainer>
    </BuisnessProcessWrapper>
  );
};
export default RegistrationScreen;
