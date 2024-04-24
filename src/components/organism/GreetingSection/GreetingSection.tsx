import React from 'react';
import { Text, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { CurrentUser } from '@/types/schemas/types';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';

const GreetingSection = () => {
  const { fonts, layout, gutters, borders } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const { openLink } = useLoginScreenLogic();

  const handleLoginPress = () => {
    void openLink();
  };
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  if (!isUserAuthenticated) {
    return (
      <>
        <Text style={[fonts.textDark, gutters.margin_14]}>
          <Text style={[fonts.size_16, fonts.textLeft, fonts.bold]}>
            {t('Greeting')}
          </Text>
          {t('App_Description')}
        </Text>
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            layout.center,
            gutters.marginVertical_16,
            gutters.columnGap_10,
          ]}>
          <Text
            style={[
              fonts.textDark,
              fonts.textLeft,
              { width: moderateScale(150) },
            ]}>
            {t('already_registered')}
          </Text>
          <BaseButton
            onPress={() => handleLoginPress()}
            label={t('login:LoginScreen.Login_btn')}
            style={[borders.rounded_18]}
            light
            width={moderateScale(175)}
            height={moderateScale(45)}
          />
        </View>
      </>
    );
  }
  return (
    <Text style={[fonts.textDark, gutters.margin_14]}>
      {currentUser &&
        currentUser.userApp &&
        currentUser.userApp.user &&
        currentUser.userApp.user.firstNameAr && (
          <BaseText weight={TextWeight.Bold}>
            Hello, {currentUser.userApp.user.firstNameAr}
          </BaseText>
        )}
    </Text>
  );
};

export default GreetingSection;
