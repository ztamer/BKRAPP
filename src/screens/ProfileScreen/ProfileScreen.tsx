import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { LabeledIcon, NavigationItem } from '@/components/molecules';
import { LogoutIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { CommonActions } from '@react-navigation/native';
import { BaseButton } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';

type ProfileSettingsItem = {
  id: number;
  nameEn: string;
  nameAR: string;
  display?: boolean;
};

const ProfileScreen = ({
  navigation,
}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout, gutters, fonts, borders } = useTheme();
  const { t } = useTranslation(['login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const { openLink } = useLoginScreenLogic();

  const handleLoginPress = () => {
    void openLink();
  };
  const ProfileSettingsList: ProfileSettingsItem[] = [
    {
      id: 1,
      nameEn: 'Personal info',
      nameAR: 'المعلومات الشخصية',
      display: isUserAuthenticated,
    },
    {
      id: 2,
      nameEn: 'Support / Contact us',
      nameAR: 'الدعم / اتصل بنا',
      display: true,
    },
    { id: 3, nameEn: 'FAQs', nameAR: 'الأسئلة الشائعة', display: true },
    { id: 4, nameEn: 'How it works', nameAR: 'كيف يعمل', display: true },
    { id: 5, nameEn: 'Branch locator', nameAR: 'محدد الفروع', display: true },
    { id: 6, nameEn: 'Payment methods', nameAR: 'طرق الدفع', display: true },
    {
      id: 7,
      nameEn: 'Terms & conditions',
      nameAR: 'البنود والشروط',
      display: true,
    },
  ];
  const dispatch = useDispatch();
  const handleNavigateToItem = (id: number) => {
    switch (id) {
      case 1:
        navigation.navigate(Pages.USER_PROFILE_DETAILS_SCREEN);
        break;
      case 3:
        navigation.navigate(Pages.FAQ_SCREEN);
        break;
      case 4:
        navigation.navigate(Pages.HOW_IT_WORKS);
        break;
      case 5:
        navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
        break;
      case 6:
        navigation.navigate(Pages.PAYMENT_METHODS);
        break;
      case 7:
        navigation.navigate(Pages.TERMS_CONDITIONS_SCREEN);
        break;
      default:
        navigation.goBack();
    }
  };
  return (
    <BusinessProcessWrapper
      onNotificationPress={() => {
        // navigation.navigate(Pages.NOTIFICATION_SCREEN);
      }}>
      <View style={[layout.colVCenter]}>
        {!isUserAuthenticated && (
          <BaseButton
            onPress={() => handleLoginPress()}
            label={t('login:LoginScreen.Login_btn')}
            style={[borders.rounded_18, gutters.marginVertical_16]}
            width={moderateScale(170)}
            height={moderateScale(45)}
          />
        )}
        {ProfileSettingsList.filter(i => {
          return i.display === true;
        }).map(item => (
          <NavigationItem
            key={item.id}
            label={item.nameEn}
            onPress={() => handleNavigateToItem(item.id)}
          />
        ))}
      </View>
      {isUserAuthenticated && (
        <View
          style={[
            gutters.marginVertical_20,
            layout.itemsStart,
            gutters.marginHorizontal_12,
          ]}>
          <LabeledIcon
            leftIcon={
              <LogoutIcon
                fill={fonts.red500.color}
                width={moderateScale(18)}
                height={moderateScale(18)}
              />
            }
            label={'logout'}
            color={'red500'}
            onPress={() => {
              dispatch(AuthModule.actions.authLogoutRequestAction());
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'Home' }],
                }),
              );
            }}
          />
        </View>
      )}
    </BusinessProcessWrapper>
  );
};

export default ProfileScreen;
