import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View, Text } from 'react-native';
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
  UserIcon,
  LanguageIcon,
} from '@/components/atoms/Icons';
import { Dim, moderateScale } from '@/helpers/dim';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import Modal from 'react-native-modal';
import { CommonActions } from '@react-navigation/native';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';

type ProfileSettingsItem = {
  id: number;
  nameEn: string;
  nameAR: string;
  display?: boolean;
  icon?: React.ReactNode;
};
type BlocsItem = {
  id: number;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  icon: React.ReactNode;
  imgSource: any;
  bgColor?: any;
  onPress?: () => void;
};

const ProfileScreen = ({
  navigation,
}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout, gutters, borders, backgrounds, images, fonts } = useTheme();
  const { t } = useTranslation(['login', 'common', 'loan']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const { startKeyClockLogin } = useLoginScreenLogic();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const handleLoginPress = () => {
    void startKeyClockLogin();
  };
  const WIDTH_ICON = moderateScale(20);
  const TopBlocs: BlocsItem[] = [
    {
      id: 1,
      titleEn: 'Personal info',
      titleAr: 'المعلومات الشخصية',
      descriptionEn: 'Manage your profile',
      descriptionAr: 'إدارة ملفك الشخصي',
      icon: (
        <PersonIcon
          width={moderateScale(18)}
          style={[gutters.marginBottom_10]}
        />
      ),
      imgSource: images.ProfileScreen.profileInfo,
      bgColor: '#006A73',
      onPress: () => navigation.navigate(Pages.USER_PROFILE_DETAILS_SCREEN),
    },
    {
      id: 2,
      titleEn: 'Payment cards',
      titleAr: 'بطاقات الدفع',
      descriptionEn: 'Manage saved cards',
      descriptionAr: 'إدارة البطاقات المحفوظة',
      icon: (
        <SupportIcon
          width={moderateScale(18)}
          style={[gutters.marginBottom_10]}
        />
      ),
      imgSource: images.ProfileScreen.paymentCard,
      bgColor: '#49499C',
    },
  ];
  const ProfileSettingsList: ProfileSettingsItem[] = [
    {
      id: 1,
      nameEn: 'Support',
      nameAR: 'الدعم / اتصل بنا',
      display: true,
      icon: <SupportIcon width={moderateScale(18)} />,
    },
    {
      id: 2,
      nameEn: 'Frequently asked',
      nameAR: 'الأسئلة الشائعة',
      display: true,
      icon: <FAQIcon width={WIDTH_ICON} />,
    },
    {
      id: 3,
      nameEn: 'How it works',
      nameAR: 'كيف يعمل',
      display: true,
      icon: <WorksIcon width={WIDTH_ICON} />,
    },
    {
      id: 4,
      nameEn: 'Branch locator',
      nameAR: 'محدد الفروع',
      display: true,
      icon: <BranchIcon width={WIDTH_ICON} />,
    },
    {
      id: 5,
      nameEn: 'Payment methods',
      nameAR: 'طرق الدفع',
      display: true,
      icon: <BankIcon width={WIDTH_ICON} />,
    },
    {
      id: 6,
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
      case 2:
        navigation.navigate(Pages.FAQ_SCREEN);
        break;
      case 3:
        navigation.navigate(Pages.HOW_IT_WORKS);
        break;
      case 4:
        navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
        break;
      case 5:
        navigation.navigate(Pages.PAYMENT_METHODS);
        break;
      case 6:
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
      <ScrollView
        style={[
          backgrounds.base,
          gutters.paddingHorizontal_14,
          gutters.paddingVertical_14,
          borders.rounded_24,
          { height: Dim.getDimension(1000) },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={[layout.colVCenter]}>
          {!isUserAuthenticated && (
            <View
              style={[
                borders.rounded_20,
                layout.row,
                i18next.language === Languages.AR && layout.rowReverse,
                layout.justifyBetween,
                layout.center,
                layout.fullWidth,
                gutters.columnGap_10,
                gutters.paddingHorizontal_20,
                gutters.paddingLeft_30,
                backgrounds.primaryLight500,
              ]}>
              <UserIcon width={22} />
              <View style={[layout.width60]}>
                <Text
                  style={[
                    fonts.textDark,
                    fonts.bold,
                    i18next.language === Languages.AR
                      ? fonts.textRight
                      : fonts.textLeft,
                  ]}>
                  {t('common:already_registered')}
                </Text>
                <Text
                  style={[
                    fonts.textDark,
                    i18next.language === Languages.AR
                      ? fonts.textRight
                      : fonts.textLeft,
                  ]}>
                  {t('common:login_description')}
                </Text>
              </View>
              <BaseButton
                onPress={() => handleLoginPress()}
                label={t('login:LoginScreen.Login_btn')}
                type={'darkPrimary'}
                labelStyle={[{ color: '#C3D72D' }]}
                withShadow
              />
            </View>
          )}
          {isUserAuthenticated && (
            <View style={[layout.row, gutters.columnGap_10]}>
              {TopBlocs.map(item => (
                <TouchableOpacity onPress={item.onPress} key={item.id}>
                  <View
                    style={[
                      borders.rounded_10,
                      layout.relative,
                      { backgroundColor: item.bgColor },
                    ]}>
                    <ImageVariant
                      source={item.imgSource}
                      resizeMode={'cover'}
                      style={[layout.absolute, { width: '100%' }]}
                    />
                    <View style={[gutters.padding_16]}>
                      {item.icon}
                      <BaseText
                        variant={TextVariant.H3}
                        weight={TextWeight.Bold}
                        color={'light'}>
                        {item.titleEn}
                      </BaseText>
                      <BaseText variant={TextVariant.M} color={'light'}>
                        {item.descriptionEn}
                      </BaseText>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {ProfileSettingsList.filter(i => {
            return i.display === true;
          }).map(item => (
            <NavigationItem
              key={item.id}
              label={
                i18next.language === Languages.AR ? item.nameAR : item.nameEn
              }
              icon={item.icon}
              onPress={() => handleNavigateToItem(item.id)}
            />
          ))}
        </View>
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_16,
            gutters.marginHorizontal_5,
          ]}>
          <View style={[layout.row, layout.itemsCenter, gutters.columnGap_10]}>
            <LanguageIcon width={WIDTH_ICON} />
            <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
              {t('common:Change_language')}
            </BaseText>
          </View>

          <TouchableOpacity
            onPress={() => console.log('updateLanguage')}
            style={[layout.row, layout.center]}>
            <BaseText
              weight={TextWeight.Bold}
              variant={TextVariant.M}
              color={'primary'}>
              {i18next.language === Languages.AR ? Languages.EN : 'عربي'}
            </BaseText>
          </TouchableOpacity>
        </View>
        {isUserAuthenticated && (
          <View
            style={[
              gutters.marginVertical_20,
              gutters.marginHorizontal_10,
              layout.itemsStart,
            ]}>
            <LabeledIcon
              leftIcon={
                <LogoutIcon width={WIDTH_ICON} height={moderateScale(18)} />
              }
              label={'logout'}
              color={'red600'}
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
              { width: moderateScale(335), height: moderateScale(170) },
            ]}>
            <View
              style={[
                gutters.marginVertical_20,
                gutters.marginHorizontal_12,
                layout.row,
                layout.justifyBetween,
                gutters.columnGap_14,
              ]}>
              <BaseText
                variant={TextVariant.L}
                weight={TextWeight.Bold}
                textAlign={'center'}>
                Log out?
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
            <BaseText
              variant={TextVariant.M}
              textAlign={'left'}
              style={[
                gutters.marginHorizontal_12,
                gutters.marginBottom_20,
                fonts.gray500,
              ]}>
              Are you sure you want to log out from Lime?
            </BaseText>
            <View style={[layout.colVCenter, gutters.rowGap_20]}>
              <BaseButton
                onPress={() => handleLogout()}
                label={'Yes, Log Out'}
                labelStyle={[{ color: '#9E2E42' }]}
                style={[borders.rounded_20, backgrounds.red400, borders.red400]}
                width={moderateScale(295)}
                height={moderateScale(42)}
                leftIcon={
                  <LogoutIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                  />
                }
              />
            </View>
          </View>
        </Modal>
      </ScrollView>
    </BusinessProcessWrapper>
  );
};

export default ProfileScreen;
