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
  CardsIcon,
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
  name: string;
  display?: boolean;
  icon?: React.ReactNode;
};
type BlocsItem = {
  id: number;
  title: 'personal_infos' | 'card_payment';
  description: 'personal_infos_description' | 'card_payment_description';
  icon: React.ReactNode;
  imgSource: any;
  bgColor?: any;
  onPress?: () => void;
};

const ProfileScreen = ({
  navigation,
}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout, gutters, borders, backgrounds, images, fonts, colors } =
    useTheme();
  const { t } = useTranslation(['profile', 'login', 'common', 'loan']);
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
      title: 'personal_infos',
      description: 'personal_infos_description',
      icon: (
        <PersonIcon
          width={moderateScale(48)}
          height={moderateScale(48)}
          color={'white'}
          style={[
            gutters.marginBottom_20,
            i18next.language === Languages.AR && layout.selfEnd,
          ]}
        />
      ),
      imgSource: images.ProfileScreen.profileInfo,
      bgColor: '#006A73',
      onPress: () => navigation.navigate(Pages.USER_PROFILE_DETAILS_SCREEN),
    },
    {
      id: 2,
      title: 'card_payment',
      description: 'card_payment_description',
      icon: (
        <CardsIcon
          width={moderateScale(48)}
          height={moderateScale(48)}
          style={[
            gutters.marginBottom_20,
            i18next.language === Languages.AR && layout.selfEnd,
          ]}
        />
      ),
      imgSource: images.ProfileScreen.paymentCard,
      bgColor: '#49499C',
    },
  ];
  const ProfileSettingsList: ProfileSettingsItem[] = [
    {
      id: 1,
      name: 'support',
      display: true,
      icon: <SupportIcon width={WIDTH_ICON} />,
    },
    {
      id: 2,
      name: 'frequently_asked',
      display: true,
      icon: <FAQIcon width={WIDTH_ICON} />,
    },
    {
      id: 3,
      name: 'how_it_works',
      display: true,
      icon: <WorksIcon width={WIDTH_ICON} />,
    },
    {
      id: 4,
      name: 'branch_locator',
      display: true,
      icon: <BranchIcon width={WIDTH_ICON} />,
    },
    {
      id: 5,
      name: 'payment_methods',
      display: true,
      icon: <BankIcon width={WIDTH_ICON} />,
    },
    {
      id: 6,
      name: 'terms_and_conditions',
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
            <View
              style={[
                layout.row,
                layout.justifyBetween,
                layout.fullWidth,
                i18next.language === Languages.AR && layout.rowReverse,
              ]}>
              {TopBlocs.map(item => (
                <TouchableOpacity
                  onPress={item.onPress}
                  key={item.id}
                  style={[layout.fullWidth, { maxWidth: '48%' }]}>
                  <View
                    style={[
                      borders.rounded_20,
                      layout.fullWidth,
                      { backgroundColor: item.bgColor, overflow: 'hidden' },
                    ]}>
                    <ImageVariant
                      source={item.imgSource}
                      resizeMode={'stretch'}
                      style={[layout.absolute, layout.top0, { width: '100%' }]}
                    />
                    <View style={[gutters.padding_16]}>
                      {item.icon}
                      <BaseText
                        variant={TextVariant.H3}
                        weight={TextWeight.Bold}
                        style={{ color: colors.light }}>
                        {t(item.title)}
                      </BaseText>
                      <BaseText
                        variant={TextVariant.M}
                        style={{ color: colors.light }}>
                        {t(item.description)}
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
              label={t(item.name, item.name)}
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
            i18next.language === Languages.AR && layout.rowReverse,
          ]}>
          <View
            style={[
              layout.row,
              layout.itemsCenter,
              gutters.columnGap_10,
              i18next.language === Languages.AR && layout.rowReverse,
            ]}>
            <LanguageIcon width={WIDTH_ICON} />
            <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
              {t('common:Change_language')}
            </BaseText>
          </View>

          <TouchableOpacity
            onPress={() =>
              void i18next.changeLanguage(
                i18next.language === Languages.AR ? Languages.EN : Languages.AR,
              )
            }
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
              gutters.marginVertical_16,
              gutters.marginHorizontal_5,
              layout.itemsStart,
              i18next.language === Languages.AR && layout.rowReverse,
            ]}>
            <LabeledIcon
              leftIcon={
                <LogoutIcon width={WIDTH_ICON} height={moderateScale(18)} />
              }
              labelProps={{
                weight: TextWeight.Bold,
              }}
              style={gutters.columnGap_10}
              label={t('common:logout')}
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
                {t('common:ask_logout')}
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
              {t('common:logout_confirm')}
            </BaseText>
            <View style={[layout.colVCenter, gutters.rowGap_20]}>
              <BaseButton
                onPress={() => handleLogout()}
                label={t('common:logout_accept')}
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
