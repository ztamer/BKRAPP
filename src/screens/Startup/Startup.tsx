import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';
import { BaseButton, Illustration } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { useNavigation } from '@react-navigation/native';
import { BuisnessProcessWrapper } from '@/components/template';

type StartupScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.STARTUP_SCREEN
>;
function Startup() {
  const { layout, gutters, common } = useTheme();
  const { t } = useTranslation(['startup', 'login']);
  const navigation = useNavigation<StartupScreenNavigationProp>();
  const handleSigneInBtn = () => {
    navigation.navigate(Pages.LOGIN_SCREEN);
  };
  const handleRegistrationBtn = () => {
    navigation.navigate(Pages.REGISTRATION_SCREEN);
  };

  return (
    <BuisnessProcessWrapper showLogo={false} showBackButton={false}>
      <View style={[layout.center, gutters.rowGap_18, gutters.marginTop_80]}>
        <Illustration name={IllustrationName.LOGO} size={IllustrationSize.L} />
        <BaseButton
          onPress={handleSigneInBtn}
          label={t('login:SignUPScreen.SignIN_BTN')}
          style={common.roundedBox20}
          width={moderateScale(250)}
          height={moderateScale(48)}
          light
        />
        <BaseButton
          onPress={handleRegistrationBtn}
          label={t('login:SignUPScreen.Create_New_Account')}
          style={common.roundedBox20}
          width={moderateScale(250)}
          height={moderateScale(48)}
        />
      </View>
    </BuisnessProcessWrapper>
  );
}

export default Startup;
