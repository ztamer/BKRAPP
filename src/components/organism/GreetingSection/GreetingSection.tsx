import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { CurrentUser } from '@/types/schemas/types';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';

interface GreetingProps {
  isHomeScreen?: boolean;
}
const GreetingSection = ({ isHomeScreen = true }: GreetingProps) => {
  const { fonts, layout, images } = useTheme();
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
          styles.header,
          { backgroundColor: isHomeScreen ? '#C3D72D' : '#E3DAD6' },
        ]}>
        <View style={[layout.width70]}>
          <Text style={[fonts.textDark, fonts.size_24, fonts.bold]}>
            {t('Greeting')}
          </Text>
          <Text style={[fonts.textDark]}>{t('App_Description')}</Text>
        </View>
        {isHomeScreen && (
          <ImageVariant source={images.welcome.headerBg} style={styles.img} />
        )}
      </View>
    );
  }
  return (
    <View style={styles.header}>
      <View>
        <Text>
          {currentUser &&
            currentUser.userApp &&
            currentUser.userApp.user &&
            currentUser.userApp.user.firstNameAr && (
              <BaseText weight={TextWeight.Bold}>
                Hello, {currentUser.userApp.user.firstNameAr}
              </BaseText>
            )}
        </Text>
        <Text style={[fonts.textDark, fonts.size_16]}>{t('HomeDescrip')}</Text>
      </View>
      {isHomeScreen && (
        <ImageVariant source={images.welcome.headerBg} style={styles.img} />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  header: {
    position: 'relative',
    paddingRight: 14,
    paddingLeft: 14,
    paddingBottom: 80,
    paddingTop: 60,
  },
  img: {
    width: 86,
    height: 80,
    objectFit: 'contain',
    position: 'absolute',
    right: 0,
    bottom: '50%',
  },
});

export default GreetingSection;
