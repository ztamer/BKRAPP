import React, { useEffect, useRef, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
  TaskScreen,
} from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import CheckBox from '@/components/atoms/CheckBox';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { AccessoryRenderFunction } from '@/components/atoms/InputText/TextInput';

import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { TermsAndPoliciesModal } from '@/screens/Modals';
import { EyeHiddenIcon, EyeIcon } from '@/components/atoms/Icons';
import { useDispatch, useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';

type RegistrationScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.REGISTRATION_SCREEN
>;
const RegistrationScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['login', 'common']);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);
  const navigation = useNavigation<RegistrationScreenNavigationProp>();
  const [password, setPassword] = useState<string>(__DEV__ ? 'proxym_1T' : '');
  const [username, setUsername] = useState<string>(
    __DEV__ ? '+20 10 1234 5678' : '',
  );
  const [hidePassword, setHidePassword] = useState<boolean>(true);
  const termsAndPoliciesModalRef = useRef<BottomSheetModal>(null);
  const dispatch = useDispatch();
  const closeBottomSheet = () => {
    if (termsAndPoliciesModalRef.current) {
      termsAndPoliciesModalRef.current.close();
    }
  };
  const startOnboardingProcess = () => {
    console.log('startOnboardingProcess ===');
    dispatch(
      BusinessProcessModule.actions.startProcessAction({
        processKey: 'FAB_ONBOARDING_WORKFLOW',
        request: {
          additionalData: {
            form_mobile_number: '09632523',

            form_password: 'hh',

            initiator: '09632523',
          },
        },
      }),
    );
  };
  const handleButtonPress = () => {
    void startOnboardingProcess();
    navigation.navigate(Modals.OTP_MODAL);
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
  const handleAcceptTerms = () => {
    setAcceptTerms(prev => !prev);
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
    setHidePassword(prevState => !prevState);
  };
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  useEffect(() => {
    console.log('task ___', task);
  }, [task]);
  return (
    <BuisnessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>
          {t('SignUPScreen.SignUP_title')}
        </Text>
        <Text style={fonts.dark}>{t('SignUPScreen.SignUP_Subtitle_Text')}</Text>
        <View
          style={[
            layout.fullWidth,
            gutters.rowGap_12,
            gutters.marginVertical_12,
          ]}>
          <TextInputField
            placeholder={'+20-- Mobile Number'}
            onChangeText={handleUsername}
            value={username}
          />
          <TextInputField
            onChangeText={handlePassword}
            placeholder={t('LoginScreen.Login_Password_Input')}
            rightAccessory={renderEye}
            value={password}
            secureTextEntry={hidePassword}
          />
        </View>
        <View
          style={[layout.row, i18next.language === 'ar' && layout.rowReverse]}>
          <CheckBox
            selected={acceptTerms}
            labelWidth={moderateScale(200)}
            label={t('SignUPScreen.SignUP_CGU_Text')}
            onPress={handleAcceptTerms}
            showCheckBox
          />
          <TouchableOpacity
            onPress={() => termsAndPoliciesModalRef?.current?.present()}>
            <Text style={[fonts.textUnderLine, fonts.textTermsOfUse]}>
              {t('SignUPScreen.Terms_Of_Use')}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={[layout.row, gutters.columnGap_10]}>
          <TouchableOpacity onPress={handleAlreadyRegistred}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              {t('SignUPScreen.SignUP_Already')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        disabled={!username || !password || !acceptTerms}
        label={t('common:GetStarted')}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
      <TaskScreen
        taskName={'FAB_ONBOARDING_WORKFLOW'}
        task={task}
        isLoading={false}
        clear={() => {
          console.log('clear');
        }}
        title={'Registration'}
        setWebViewHeight={'100%'}
      />
      <BottomSheetContainer
        name={Modals.TERMS_AND_Conditions_MODAL}
        ref={termsAndPoliciesModalRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={closeBottomSheet}
        snapPoints={['95%']}>
        <TermsAndPoliciesModal />
      </BottomSheetContainer>
    </BuisnessProcessWrapper>
  );
};
export default RegistrationScreen;
