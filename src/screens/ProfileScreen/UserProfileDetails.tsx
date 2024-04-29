import React, { useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { CurrentUser } from '@/types/schemas/types';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { ArrowLineIcon, EditIcon } from '@/components/atoms/Icons';
import ToggleSwitch from 'toggle-switch-react-native';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { SafeScreen } from '@/components/template';
import TouchID from 'react-native-touch-id';
import ReactNativeBiometrics from 'react-native-biometrics';
import { biometricEnrollStartAction } from '@/store/localStore/challengeStore/action';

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
  const [biometricIdStatus, setBiometricIdStatus] = useState<boolean>(true);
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
        console.log('biometryType ----.', biometryType);
        if (biometryType) {
          console.log('Biometric is supported.');
          dispatch(biometricEnrollStartAction({}));
          authenticate();
        }
      })
      .catch(error => {
        // Failure code
        console.log(error);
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
      .then((success: any) => {
        // Authentication was successful
        console.log('Authentication successful', success);
        void rnBiometrics.createKeys().then(resultObject => {
          const { publicKey } = resultObject;
          console.log('publicKey ------', publicKey);
          if (publicKey) {
            // setBiometricSecret(publicKey);
          } else {
            console.error('Biometric authentication failed');
          }
        });
      })
      .catch((e: any) => {
        // Authentication failed
        console.log('Authentication failed', e);
        // Handle the error, e.g., show an error message to the user
      });
  };
  useEffect(() => {
    if (currentUser && currentUser?.userApp?.user) {
      const data: UserPersonalDataItem[] = [
        {
          key: 'MOBILE',
          label: 'Phone number',
          value: currentUser?.userApp?.user?.phoneNumber,
        },
        {
          key: 'EMAIL',
          label: 'Email',
          value: currentUser?.userApp?.user?.email,
        },
        { key: 'PASSWORD', label: 'Password', value: '**********' },
        {
          key: 'EMPLOYMENT',
          label: 'Employment type',
          value: currentUser?.userApp?.user?.employedType,
        },
        {
          key: 'CHILDREN',
          label: 'Number of children',
          value: currentUser?.userApp?.user?.nbrDependents,
        },
      ];
      setUserPersonalData(data);
    }
  }, [currentUser]);
  return (
    <SafeScreen title={'Personal info'} displayBackIcon>
      <ScrollView style={[layout.fullHeight, gutters.marginBottom_40]}>
        {userPersonalData &&
          userPersonalData.map(item => (
            <View key={item.key}>
              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  gutters.marginVertical_16,
                ]}>
                <View style={gutters.rowGap_5}>
                  <BaseText color={'gray200'} variant={TextVariant.M}>
                    {item.label}
                  </BaseText>
                  <BaseText variant={TextVariant.M}>{item.value}</BaseText>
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
                  style={[layout.row, layout.center]}>
                  <EditIcon />
                  <BaseText variant={TextVariant.M} style={fonts.textUnderLine}>
                    Edit
                  </BaseText>
                </TouchableOpacity>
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
          ))}
        <View>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
            ]}>
            <View style={gutters.rowGap_5}>
              <BaseText color={'gray200'} variant={TextVariant.M}>
                Manage my cards
              </BaseText>
              <BaseText variant={TextVariant.M}>No cards saved</BaseText>
            </View>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(Pages.MANAGE_SAVED_CARDS);
              }}
              style={[layout.row, layout.center]}>
              <ArrowLineIcon />
            </TouchableOpacity>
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
        <View>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
            ]}>
            <BaseText variant={TextVariant.M}>Uploaded documents</BaseText>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(Pages.UPLOADED_DOCUMENTS);
              }}
              style={[layout.row, layout.center]}>
              <ArrowLineIcon />
            </TouchableOpacity>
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
        <View>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
            ]}>
            <BaseText variant={TextVariant.M}>Biometric ID</BaseText>
            <ToggleSwitch
              isOn={biometricIdStatus}
              onColor={'#0F4B8D'}
              offColor={'#B0BBD2'}
              size={'medium'}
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
        <View>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              gutters.marginVertical_16,
            ]}>
            <BaseText variant={TextVariant.M}>Change language</BaseText>
            <TouchableOpacity
              onPress={() => console.log('updateLanguage')}
              style={[layout.row, layout.center]}>
              <BaseText variant={TextVariant.M} color={'primary'}>
                {i18next.language === Languages.AR ? 'English' : 'عربي'}
              </BaseText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default UserProfileDetails;
