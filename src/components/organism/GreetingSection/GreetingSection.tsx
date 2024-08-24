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
import { moderateScale } from '@/helpers/dim';
import { Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';

interface GreetingProps {
  isHomeScreen?: boolean;
}
const GreetingSection = ({ isHomeScreen = true }: GreetingProps) => {
  const { fonts, layout, images, gutters } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const navigation = useNavigation();
  const routeName =
    navigation?.getState?.()?.routes?.[navigation?.getState?.()?.index ?? 0]
      ?.name ?? '';
  if (!isUserAuthenticated) {
    return (
      <View
        style={[
          styles.header,
          { backgroundColor: isHomeScreen ? '#C3D72D' : '#E3DAD6' },
        ]}>
        <View style={[layout.justifyBetween]}>
          {routeName === Pages.PROFILE_SCREEN ? (
            <View style={[layout.width70]}>
              <Text style={[fonts.textDark, fonts.bold, fonts.size_24]}>
                {t('MY_Profile')}
              </Text>
              <Text style={[fonts.textDark]}>{t('Profile_Description')}</Text>
            </View>
          ) : (
            <View style={[layout.width70]}>
              <Text style={[fonts.textDark, fonts.bold, fonts.size_24]}>
                {t('Greeting')}
              </Text>
              <Text style={[fonts.textDark]}>{t('App_Description')}</Text>
            </View>
          )}

          <View>
            {isHomeScreen && (
              <ImageVariant
                source={images.welcome.headerBg}
                style={styles.img}
              />
            )}
          </View>
        </View>
      </View>
    );
  }
  return (
    <View
      style={[
        styles.header,
        { backgroundColor: isHomeScreen ? '#C3D72D' : '#E3DAD6' },
      ]}>
      <View style={[layout.justifyBetween, gutters.paddingTop_14]}>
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
          <Text style={[fonts.textDark]}>{t('HomeDescrip')}</Text>
        </View>
        <View>
          {isHomeScreen && (
            <ImageVariant source={images.welcome.headerBg} style={styles.img} />
          )}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  header: {
    position: 'relative',
    paddingLeft: 14,
    paddingBottom: 80,
    paddingTop: 70,
  },
  img: {
    width: 90,
    height: 100,
    objectFit: 'contain',
    position: 'absolute',
    right: 0,
    bottom: moderateScale(-25),
  },
});

export default GreetingSection;
