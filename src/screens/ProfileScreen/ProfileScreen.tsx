import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  BankIcon,
  BranchIcon,
  CardsIcon,
  FAQIcon,
  LanguageIcon,
  LogoutIcon,
  PersonIcon,
  TermsIcon,
  WorksIcon,
} from '@/components/atoms/Icons';
import { LabeledIcon, NavigationItem } from '@/components/molecules';
import LoginCard from '@/components/molecules/LoginCard';
import {
  BottomSheetContainer,
  BusinessProcessWrapper,
  CombinedHeaderLayout,
} from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Modals, Pages } from '@/enums/Pages';
import { StorageKeys } from '@/enums/StorageKeys';
import { Dim, moderateScale } from '@/helpers/dim';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { AuthModule } from '@retail/rise-frontend-state-management';
import i18next from 'i18next';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useMMKVBoolean } from 'react-native-mmkv';
import { useDispatch } from 'react-redux';
import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';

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
}: AppScreenProps<Pages.PROFILE_SCREEN>) => {
  const {
    layout,
    gutters,
    borders,
    backgrounds,
    images,
    fonts,
    colors,
    common,
  } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['profile', 'login', 'common', 'loan']);
  const [, setIsLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);

  const logoutBottomSheetRef = useRef<BottomSheetModal>(null);

  const { isUserAuthenticated } = useCurrentUser();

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
      onPress: () => navigation.navigate(Pages.SAVED_CARDS_SCREEN),
    },
  ];
  const ProfileSettingsList: ProfileSettingsItem[] = [
    {
      id: 1,
      name: 'frequently_asked',
      display: true,
      icon: <FAQIcon width={WIDTH_ICON} />,
    },
    {
      id: 2,
      name: 'how_it_works',
      display: true,
      icon: <WorksIcon width={WIDTH_ICON} />,
    },
    {
      id: 3,
      name: 'branch_locator',
      display: true,
      icon: <BranchIcon width={WIDTH_ICON} />,
    },
    {
      id: 4,
      name: 'payment_methods',
      display: true,
      icon: <BankIcon width={WIDTH_ICON} />,
    },
    {
      id: 5,
      name: 'terms_and_conditions',
      display: true,
      icon: <TermsIcon width={WIDTH_ICON} />,
    },
  ];

  const handleLogout = () => {
    dispatch(AuthModule.actions.authLogoutRequestAction());
    setIsLoggedIn(false);
    logoutBottomSheetRef?.current?.close();
  };

  const handleNavigateToItem = (id: number) => {
    switch (id) {
      case 1:
        navigation.navigate(Pages.FAQ_SCREEN);
        break;
      case 2:
        navigation.navigate(Pages.HOW_IT_WORKS);
        break;
      case 3:
        navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
        break;
      case 4:
        navigation.navigate(Pages.PAYMENT_METHODS);
        break;
      case 5:
        navigation.navigate(Pages.TERMS_CONDITIONS_SCREEN);
        break;
      default:
        navigation.goBack();
    }
  };

  return (
    <BusinessProcessWrapper withGreeting isProfileScreen>
      <ScrollView
        style={[
          backgrounds.base,
          gutters.paddingHorizontal_20,
          gutters.paddingVertical_14,
          borders.rounded_24,
          { height: Dim.getDimension(1000) },
        ]}
        showsVerticalScrollIndicator={false}>
        {!isUserAuthenticated && <LoginCard />}
        {isUserAuthenticated && (
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              layout.fullWidth,
              gutters.marginBottom_16,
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
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_16,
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
            onPress={() => {
              void i18next.changeLanguage(
                i18next.language === Languages.AR ? Languages.EN : Languages.AR,
              );
              sharedLocalStorage.set(
                SharedStorageKeys.Lang,
                i18next.language === Languages.AR ? Languages.EN : Languages.AR,
              );
            }}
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
                logoutBottomSheetRef?.current?.present();
              }}
            />
          </View>
        )}
        <BottomSheetContainer
          name={Modals.LOG_OUT}
          ref={logoutBottomSheetRef}
          enableDismissOnClose
          onDismiss={() => logoutBottomSheetRef?.current?.close()}
          indicatorStyle={{ backgroundColor: '#DEEBED' }}
          snapPoints={['28%']}>
          <BottomSheetView
            style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                logoutBottomSheetRef?.current?.close();
              }}
              actionText={t('common:ask_logout')}
              customModalHeaderStyle={[gutters.marginBottom_12]}>
              <View style={[layout.fullWidth, gutters.paddingHorizontal_20]}>
                <BaseText
                  variant={TextVariant.M}
                  textAlign={'left'}
                  style={[gutters.marginBottom_20, fonts.gray500]}>
                  {t('common:logout_confirm')}
                </BaseText>
                <BaseButton
                  onPress={() => handleLogout()}
                  label={t('common:logout_accept')}
                  labelStyle={[{ color: '#9E2E42', marginBottom: 2 }]}
                  style={[
                    borders.rounded_20,
                    backgrounds.red400,
                    borders.red400,
                    layout.fullWidth,
                    {},
                  ]}
                  height={moderateScale(42)}
                  leftIcon={
                    <LogoutIcon
                      width={moderateScale(18)}
                      height={moderateScale(18)}
                    />
                  }
                  leftIconStyle={{
                    marginRight: 6,
                  }}
                />
              </View>
            </CombinedHeaderLayout>
          </BottomSheetView>
        </BottomSheetContainer>
      </ScrollView>
    </BusinessProcessWrapper>
  );
};

export default ProfileScreen;
