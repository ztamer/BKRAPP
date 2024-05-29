import React from 'react';
import { Text, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { CurrentUser } from '@/types/schemas/types';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';

const GreetingSection = () => {
  const { fonts, layout, gutters, backgrounds, images } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  if (!isUserAuthenticated) {
    return (
      <View
        style={[
          layout.relative,
          backgrounds.primaryLight,
          gutters.paddingHorizontal_14,
          gutters.paddingVertical_10,
          gutters.paddingBottom_40,
        ]}>
        <View style={[layout.width70]}>
          <Text style={[fonts.textDark, fonts.bold, fonts.size_24]}>
            {t('Greeting')}
          </Text>
          <Text style={[fonts.textDark]}>{t('App_Description')}</Text>
        </View>
        <ImageVariant
          source={images.welcome.headerBg}
          style={{
            width: 86,
            height: 80,
            objectFit: 'contain',
            position: 'absolute',
            right: 0,
            bottom: '50%',
          }}
        />
      </View>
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
