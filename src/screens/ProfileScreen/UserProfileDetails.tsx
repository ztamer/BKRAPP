import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { EditIcon } from '@/components/atoms/Icons';
import { SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { maskEmail, maskPhoneNumber } from '@/helpers/utils';
import useBiometricAuth from '@/hooks/useBiometricAuth';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import {
  ErrorMessagePayload,
  ErrorMsgTypes,
} from '@/store/localStore/alertStore/types';
import { useTheme } from '@/theme';
import i18next from '@/translations';
import { UserProfileScreenProps } from '@/types/navigation';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Switch, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export interface UserPersonalDataItem {
  key: string;
  label: string;
  value: string | number;
  editable: boolean;
}

const UserProfileDetails = ({
  navigation,
}: UserProfileScreenProps<Pages.USER_PROFILE_DETAILS_SCREEN>) => {
  const { layout, gutters, fonts, common } = useTheme();
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  const { t } = useTranslation(['profile', 'common', 'login']);
  const [userPersonalData, setUserPersonalData] = useState<
    UserPersonalDataItem[] | null
  >(null);

  const { user } = useCurrentUser();
  const {
    isBiometricSupported,
    isBiometricsEnrolled,
    startEnroll,
    enrolledUser,
    resumeEnroll,
    triggerBiometricAuth,
    triggerCancelBiometricAuth,
    fingerPrintChallenge,
    setEnrolmentSecret,
    deviceMacAddress,
  } = useBiometricAuth();

  useEffect(() => {
    if (currentUser && currentUser.userApp?.user) {
      const data: UserPersonalDataItem[] = [
        {
          key: 'MOBILE',
          label: 'phone_number',
          value: maskPhoneNumber(currentUser.userApp.user?.phoneNumber),
          editable: false,
        },
        {
          key: 'EMAIL',
          label: 'email',
          value: maskEmail(currentUser.userApp.user?.email),
          editable: true,
        },
        {
          key: 'PASSWORD',
          label: 'password',
          value: '**********',
          editable: true,
        },
        {
          key: 'EMPLOYMENT',
          label: 'work_info',
          value: currentUser.userApp.user?.employedType,
          editable: true,
        },
        {
          key: 'CHILDREN',
          label: 'number_of_children',
          value: t('profile:number_children', {
            x: currentUser.userApp.user?.nbrDependents,
          }),
          editable: true,
        },
      ];
      setUserPersonalData(data);
    }
  }, [currentUser]);

  const handleBiometrics = async () => {
    const result = await triggerBiometricAuth();
    if (result?.success) {
      deviceMacAddress
        .then(deviceId => {
          resumeEnroll(deviceId);
          setEnrolmentSecret(deviceId);
        })
        .catch(error => console.error('error handleBiometrics: ', error));
    } else if (result?.error === 'user_cancel') {
      await triggerCancelBiometricAuth();
    }
  };

  const dispatch = useDispatch();

  useEffect(() => {
    if (fingerPrintChallenge?.initialResponse) {
      void (async () => {
        await handleBiometrics();
      })();
    }
  }, [fingerPrintChallenge.initialResponse]);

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
                  {item.editable ? (
                    <TouchableOpacity
                      disabled={!item.editable}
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
                        {String(t('common:edit'))}
                      </BaseText>
                      <EditIcon
                        width={moderateScale(19)}
                        height={moderateScale(19)}
                      />
                    </TouchableOpacity>
                  ) : (
                    <View />
                  )}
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

            <Switch
              trackColor={{ false: '#B0BBD2', true: '#0F4B8D' }}
              thumbColor={isBiometricsEnrolled ? '#006A73' : '#006A73'}
              ios_backgroundColor={'#B0BBD2'}
              onValueChange={() => {
                if (!isBiometricSupported || !isBiometricsEnrolled) {
                  const data: ErrorMessagePayload = {
                    type: ErrorMsgTypes.Error,
                    isBottomSheet: true,
                    title: t('login:finger_print_alert.title'),
                    message: t(
                      'login:finger_print_alert.fingerprint_not_supported',
                    ),
                    bottomSheetHeight: '50%',
                  };
                  dispatch(showAlertAction(data));
                } else {
                  startEnroll();
                }
              }}
              value={
                user?.userApp?.user?.phoneNumber
                  ? enrolledUser === user?.userApp?.user?.phoneNumber
                  : false
              }
              style={{
                backgroundColor: 'white',
                borderWidth: 1,
                borderColor: '#006A73',
              }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default UserProfileDetails;
