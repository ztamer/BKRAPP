import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { BaseButton } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { useNavigation } from '@react-navigation/native';
import { BusinessProcessWrapper } from '@/components/template';
import Brand from '../../components/molecules/Brand/Brand';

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
    <BusinessProcessWrapper showLogo={false} showBackButton={false}>
      <View style={[layout.center, gutters.rowGap_18, gutters.marginTop_80]}>
        <Brand />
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
    </BusinessProcessWrapper>
  );
}

export default Startup;
