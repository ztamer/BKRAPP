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
import { maskEmail } from '@/helpers/utils';
import { moderateScale } from '@/helpers/dim';

interface GreetingProps {
  isHomeScreen?: boolean;
  isProfileScreen?: boolean;
}
const GreetingSection = ({
  isHomeScreen = true,
  isProfileScreen = false,
}: GreetingProps) => {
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
          !isHomeScreen && { paddingTop: moderateScale(75) },
        ]}>
        <View style={[layout.width70]}>
          <Text style={[fonts.textDark, fonts.bold, fonts.size_24]}>
            {isHomeScreen ? t('Greeting') : 'My profile'}
          </Text>
          <Text style={[fonts.textDark, { lineHeight: 24 }]}>
            {isHomeScreen
              ? t('App_Description')
              : 'You’re not currently signed in.'}
          </Text>
        </View>
        {isHomeScreen && (
          <ImageVariant source={images.welcome.headerBg} style={styles.img} />
        )}
      </View>
    );
  }
  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: isHomeScreen ? '#C3D72D' : 'rgba(227, 218, 214, 1)',
        },
      ]}>
      <View>
        <Text>
          {currentUser &&
            'userApp' in currentUser &&
            currentUser.userApp?.user?.firstNameAr && (
              <BaseText weight={TextWeight.Bold}>
                {isProfileScreen
                  ? currentUser?.userApp?.user?.fullName
                  : `Hello, ${currentUser?.userApp?.user?.firstNameAr}`}
              </BaseText>
            )}
        </Text>
        <Text style={[fonts.textDark, fonts.size_16]}>
          {isProfileScreen && currentUser && 'userApp' in currentUser
            ? maskEmail(currentUser?.userApp?.user?.email)
            : t('HomeDescrip')}
        </Text>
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
    paddingRight: moderateScale(20),
    paddingLeft: moderateScale(20),
    paddingBottom: moderateScale(60),
    paddingTop: moderateScale(60),
  },
  img: {
    width: moderateScale(86),
    height: moderateScale(80),
    objectFit: 'contain',
    position: 'absolute',
    right: 0,
    top: '80%',
  },
});

export default GreetingSection;
