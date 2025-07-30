import { BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { isIOS, maskEmail } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@/store/localStore';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';
import { useCurrentUser } from '@/hooks/useCurrentUser';

interface GreetingProps {
  isHomeScreen?: boolean;
  isProfileScreen?: boolean;
}
const GreetingSection = ({
  isHomeScreen = true,
  isProfileScreen = false,
}: GreetingProps) => {
  const { fonts, layout, images } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login', 'profile']);
  const { isRTL } = useLanguageOrientation();

  const styles = useStyles(isRTL);

  const { isUserAuthenticated } = useCurrentUser();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  if (!isUserAuthenticated) {
    return (
      <View
        style={[
          styles.header,
          isRTL && layout.rowReverse,
          { backgroundColor: isHomeScreen ? '#C3D72D' : '#E3DAD6' },
          !isHomeScreen && { paddingTop: moderateScale(75) },
        ]}>
        <View style={[layout.width70]}>
          <Text
            style={[
              fonts.textDark,
              fonts.bold,
              fonts.size_24,
              isIOS && isRTL && fonts.alignRight,
            ]}>
            {isHomeScreen ? t('Greeting') : t('profile:not_signed_in.title')}
          </Text>
          <Text
            style={[
              fonts.textDark,
              { lineHeight: 24 },
              isIOS && isRTL && fonts.alignRight,
            ]}>
            {isHomeScreen
              ? t('App_Description')
              : t('profile:not_signed_in.description')}
          </Text>
        </View>
        {isHomeScreen && (
          <ImageVariant
            source={images.welcome.headerBg}
            style={[styles.img, isRTL && { transform: [{ scaleX: -1 }] }]}
          />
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
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}>
      <View>
        <Text style={{ textAlign: isRTL ? 'right' : 'left' }}>
          {currentUser &&
            'userApp' in currentUser &&
            currentUser.userApp?.user?.firstNameAr && (
              <BaseText
                weight={TextWeight.Bold}
                textAlign={isRTL ? 'right' : 'left'}>
                {/* eslint-disable-next-line no-nested-ternary*/}
                {isProfileScreen
                  ? isRTL
                    ? currentUser?.userApp?.user?.fullNameAr
                    : currentUser?.userApp?.user?.fullName
                  : `${t('common:HELLO')} ${
                      isRTL
                        ? currentUser?.userApp?.user?.firstNameAr
                        : currentUser?.userApp?.user?.firstName
                    }`}
              </BaseText>
            )}
        </Text>
        <Text
          style={[
            fonts.textDark,
            fonts.size_16,
            { textAlign: isRTL ? 'right' : 'left' },
          ]}>
          {isProfileScreen && currentUser && 'userApp' in currentUser
            ? maskEmail(currentUser?.userApp?.user?.email)
            : t('HomeDescrip')}
        </Text>
      </View>
      {isHomeScreen && (
        <ImageVariant
          source={images.welcome.headerBg}
          style={[styles.img, isRTL && { transform: [{ scaleX: -1 }] }]}
        />
      )}
    </View>
  );
};

const useStyles = (isRTL: boolean) => {
  return StyleSheet.create({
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
      right: isRTL ? undefined : 0,
      left: isRTL ? 0 : undefined,
      top: '80%',
    },
  });
};

export default GreetingSection;
