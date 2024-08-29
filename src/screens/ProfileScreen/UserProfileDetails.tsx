import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/theme';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { CurrentUser } from '@/types/schemas/types';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { EditIcon, NavigationRightArrowIcon } from '@/components/atoms/Icons';
import ToggleSwitch from 'toggle-switch-react-native';
import { SafeScreen } from '@/components/template';
import TouchID from 'react-native-touch-id';
import ReactNativeBiometrics from 'react-native-biometrics';
import { biometricEnrollStartAction } from '@/store/localStore/challengeStore/action';
import { useTranslation } from 'react-i18next';
import { maskEmail, maskPhoneNumber } from '@/helpers/utils';
import { moderateScale } from '@/helpers/dim';
import i18next from '@/translations';
import { Languages } from '@/enums/Languages';

export interface UserPersonalDataItem {
  key: string;
  label: string;
  value: string | number;
}

const UserProfileDetails = ({
  navigation,
}: UserProfileScreenProps<Pages.USER_PROFILE_DETAILS_SCREEN>) => {
  const { layout, gutters, fonts, common } = useTheme();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const { t } = useTranslation(['profile', 'common']);
  const [biometricIdStatus, setBiometricIdStatus] = useState<boolean>(false);
  const [userPersonalData, setUserPersonalData] = useState<
    UserPersonalDataItem[] | null
  >(null);
  const dispatch = useDispatch();
  const rnBiometrics = new ReactNativeBiometrics();

  const isTouchIdSupported = async () => {
    const optionalConfigObject = {
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: false, // if true is passed, it will allow isSupported to return an error if the device is not enrolled in touch id/face id etc. Otherwise, it will just tell you what method is supported, even if the user is not enrolled.  (default false)
    };

    await TouchID.isSupported(optionalConfigObject)
      .then(biometryType => {
        // Success code
        if (biometryType) {
          dispatch(biometricEnrollStartAction({}));
          authenticate();
        }
      })
      .catch(error => {
        // Failure code
        console.error(error);
      });
  };
  const authenticate = () => {
    const optionalConfigObject = {
      title: 'First Abudhabi Bank',
      imageColor: '#B69377', // Android
      imageErrorColor: '#B69377', // Android
      sensorDescription: 'Touch sensor', // Android
      sensorErrorDescription: 'Failed', // Android
      cancelText: 'Cancel', // Android
      fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: true, // iOS: allows the device to fall back to using the passcode if faceid or touch is not available. This does not mean that if touchid or faceid fails the first few times, it will revert to a passcode; rather, if the former are not enrolled, then it will use the passcode.
    };
    TouchID.authenticate('Scan your fingerprint please', optionalConfigObject)
      .then(() => {
        // Authentication was successful
        void rnBiometrics.createKeys().then(resultObject => {
          const { publicKey } = resultObject;
          if (publicKey) {
            // setBiometricSecret(publicKey);
          } else {
            console.error('Biometric authentication failed');
          }
        });
      })
      .catch((e: any) => {
        // Authentication failed
        console.error('Authentication failed', e);
        // Handle the error, e.g., show an error message to the user
      });
  };
  useEffect(() => {
    if (currentUser?.userApp?.user) {
      const data: UserPersonalDataItem[] = [
        {
          key: 'MOBILE',
          label: 'phone_number',
          value: maskPhoneNumber(currentUser.userApp.user?.phoneNumber),
        },
        {
          key: 'EMAIL',
          label: 'email',
          value: maskEmail(currentUser.userApp.user?.email),
        },
        { key: 'PASSWORD', label: 'Password', value: '**********' },
        {
          key: 'EMPLOYMENT',
          label: 'work_info',
          value: currentUser.userApp.user?.employedType,
        },
        {
          key: 'CHILDREN',
          label: 'number_of_children',
          value: t('profile:number_children', {
            x: currentUser.userApp.user?.nbrDependents,
          }),
        },
      ];
      setUserPersonalData(data);
    }
  }, [currentUser]);
  return (
    <SafeScreen title={t('personal_infos')} displayBackIcon>
      <ScrollView style={[layout.fullHeight, gutters.marginBottom_40]}>
        <BaseText
          color={'gray200'}
          variant={TextVariant.M}
          weight={TextWeight.Regular}
          style={[gutters.marginHorizontal_14]}>
          {t('profile:personal_infos_params_description')}
        </BaseText>

        <View
          style={[
            gutters.rowGap_12,
            gutters.marginVertical_20,
            gutters.marginHorizontal_14,
          ]}>
          {userPersonalData &&
            userPersonalData.map(item => (
              <View key={item.key}>
                <View
                  style={[
                    layout.row,
                    layout.justifyBetween,
                    i18next.language === Languages.AR && layout.rowReverse,
                  ]}>
                  <View style={gutters.rowGap_5}>
                    <BaseText
                      color={'gray200'}
                      variant={TextVariant.M}
                      weight={TextWeight.Regular}>
                      {t(item.label, item.label)}
                    </BaseText>
                    <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                      {item.value}
                    </BaseText>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      if (item.key === 'MOBILE') {
                        navigation.navigate(Pages.EDIT_MOBILE_OR_EMAIL, {
                          isMobileEdit: true,
                        });
                      } else if (item.key === 'EMAIL') {
                        navigation.navigate(Pages.EDIT_MOBILE_OR_EMAIL, {
                          isMobileEdit: false,
                        });
                      } else if (item.key === 'PASSWORD') {
                        navigation.navigate(Pages.EDIT_PASSWORD);
                      }
                    }}
                    style={[
                      layout.row,
                      layout.center,
                      gutters.columnGap_10,
                      i18next.language === Languages.AR && layout.rowReverse,
                    ]}>
                    <BaseText
                      style={[fonts.primary]}
                      weight={TextWeight.Bold}
                      variant={TextVariant.M}>
                      {t('common:edit')}
                    </BaseText>
                    <EditIcon
                      width={moderateScale(19)}
                      height={moderateScale(19)}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
        </View>
        <View>
          <View
            style={[
              common.dividerLarge,
              layout.center,
              layout.itemsCenter,
              layout.fullWidth,
            ]}
          />
        </View>
        <View style={[gutters.marginHorizontal_14]}>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
              i18next.language === Languages.AR && layout.rowReverse,
            ]}>
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              {t('biometric_id')}
            </BaseText>
            <ToggleSwitch
              disabled
              isOn={biometricIdStatus}
              onColor={'#0F4B8D'}
              offColor={'#B0BBD2'}
              size={'medium'}
              thumbOnStyle={{ backgroundColor: '#006A73' }}
              trackOnStyle={{
                backgroundColor: 'white',
                borderWidth: 1,
                borderColor: '#006A73',
              }}
              trackOffStyle={{
                backgroundColor: 'white',
                borderWidth: 1,
                borderColor: '#006A73',
              }}
              thumbOffStyle={{ backgroundColor: '#006A73' }}
              onToggle={isOn => {
                setBiometricIdStatus(isOn);
                void isTouchIdSupported();
              }}
            />
          </View>
          <View
            style={[
              common.divider,
              layout.center,
              layout.itemsCenter,
              layout.fullWidth,
            ]}
          />
        </View>
        <View style={[gutters.marginHorizontal_14]}>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
              i18next.language === Languages.AR && layout.rowReverse,
            ]}>
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              {t('uploaded_documents')}
            </BaseText>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(Pages.UPLOADED_DOCUMENTS);
              }}
              style={[layout.row, layout.center]}>
              <NavigationRightArrowIcon
                style={
                  i18next.language === Languages.AR
                    ? (layout.rotate180 as StyleProp<ViewStyle>)
                    : undefined
                }
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default UserProfileDetails;
