import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { LabeledIcon, NavigationItem } from '@/components/molecules';
import {
  CloseIcon,
  LogoutIcon,
  SupportIcon,
  WorksIcon,
  BranchIcon,
  TermsIcon,
  BankIcon,
  FAQIcon,
  PersonIcon,
} from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import Modal from 'react-native-modal';
import { CommonActions } from '@react-navigation/native';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

type ProfileSettingsItem = {
  id: number;
  nameEn: string;
  nameAR: string;
  display?: boolean;
  icon?: React.ReactNode;
};

const ProfileScreen = ({
  navigation,
}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout, gutters, borders, backgrounds } = useTheme();
  const { t } = useTranslation(['login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const { openLink } = useLoginScreenLogic();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const handleLoginPress = () => {
    void openLink();
  };
  const WIDTH_ICON = moderateScale(20);

  const ProfileSettingsList: ProfileSettingsItem[] = [
    {
      id: 1,
      nameEn: 'Personal info',
      nameAR: 'المعلومات الشخصية',
      display: isUserAuthenticated,
      icon: <PersonIcon width={moderateScale(18)} />,
    },
    {
      id: 2,
      nameEn: 'Support / Contact us',
      nameAR: 'الدعم / اتصل بنا',
      display: true,
      icon: <SupportIcon width={moderateScale(18)} />,
    },
    {
      id: 3,
      nameEn: 'FAQs',
      nameAR: 'الأسئلة الشائعة',
      display: true,
      icon: <FAQIcon width={WIDTH_ICON} />,
    },
    {
      id: 4,
      nameEn: 'How it works',
      nameAR: 'كيف يعمل',
      display: true,
      icon: <WorksIcon width={WIDTH_ICON} />,
    },
    {
      id: 5,
      nameEn: 'Branch locator',
      nameAR: 'محدد الفروع',
      display: true,
      icon: <BranchIcon width={WIDTH_ICON} />,
    },
    {
      id: 6,
      nameEn: 'Payment methods',
      nameAR: 'طرق الدفع',
      display: true,
      icon: <BankIcon width={WIDTH_ICON} />,
    },
    {
      id: 7,
      nameEn: 'Terms & conditions',
      nameAR: 'البنود والشروط',
      display: true,
      icon: <TermsIcon width={WIDTH_ICON} />,
    },
  ];
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(AuthModule.actions.authLogoutRequestAction());
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };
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
            icon={item.icon}
            onPress={() => handleNavigateToItem(item.id)}
          />
        ))}
      </View>
      {isUserAuthenticated && (
        <View
          style={[
            gutters.marginVertical_20,
            layout.itemsStart,
            gutters.marginHorizontal_30,
          ]}>
          <LabeledIcon
            leftIcon={
              <LogoutIcon width={WIDTH_ICON} height={moderateScale(18)} />
            }
            label={'logout'}
            color={'red500'}
            onPress={() => {
              setIsModalVisible(true);
            }}
          />
        </View>
      )}
      <Modal
        isVisible={isModalVisible}
        onSwipeComplete={() => setIsModalVisible(false)}
        swipeDirection={'left'}>
        <View
          style={[
            layout.selfCenter,
            backgrounds.light,
            borders.rounded_20,
            { width: moderateScale(335), height: moderateScale(218) },
          ]}>
          <View
            style={[
              gutters.marginVertical_20,
              gutters.marginHorizontal_12,
              layout.row,
              layout.justifyCenter,
              gutters.columnGap_14,
            ]}>
            <BaseText
              variant={TextVariant.H3}
              weight={TextWeight.Bold}
              textAlign={'center'}>
              Are you sure you want to log out?
            </BaseText>
            <TouchableOpacity
              style={[
                layout.selfCenter,
                gutters.paddingHorizontal_14,
                { width: moderateScale(15), height: moderateScale(10) },
              ]}
              onPress={() => setIsModalVisible(false)}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          <View style={[layout.colVCenter, gutters.rowGap_20]}>
            <BaseButton
              onPress={() => handleLogout()}
              label={'Log out'}
              style={[borders.rounded_20, backgrounds.red500, borders.red500]}
              width={moderateScale(295)}
              height={moderateScale(42)}
            />
            <BaseButton
              onPress={() => setIsModalVisible(false)}
              label={'cancel'}
              light
              style={[borders.rounded_20]}
              width={moderateScale(295)}
              height={moderateScale(42)}
            />
          </View>
        </View>
      </Modal>
    </BusinessProcessWrapper>
  );
};

export default ProfileScreen;
